import type {
  ApiResponse,
  CreateTaskInput,
  Task,
  TaskPriority,
  TaskStatus,
  UpdateTaskInput,
} from '../types/task';

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:3001/api/v1';

interface BackendTask {
  id: string;
  titulo: string;
  descripcion?: string;
  estado: 'pendiente' | 'en_progreso' | 'completada';
  prioridad: 'baja' | 'media' | 'alta';
  fechaLimite?: string;
  creadaEn: string;
  actualizadaEn?: string;
}

const STATUS_TO_FRONT: Record<BackendTask['estado'], TaskStatus> = {
  pendiente: 'pending',
  en_progreso: 'in_progress',
  completada: 'completed',
};

const STATUS_TO_BACK: Record<TaskStatus, BackendTask['estado']> = {
  pending: 'pendiente',
  in_progress: 'en_progreso',
  completed: 'completada',
};

const PRIORITY_TO_FRONT: Record<BackendTask['prioridad'], TaskPriority> = {
  baja: 'low',
  media: 'medium',
  alta: 'high',
};

const PRIORITY_TO_BACK: Record<TaskPriority, BackendTask['prioridad']> = {
  low: 'baja',
  medium: 'media',
  high: 'alta',
};

function mapTaskFromBackend(raw: BackendTask): Task {
  return {
    id: raw.id,
    title: raw.titulo,
    description: raw.descripcion,
    status: STATUS_TO_FRONT[raw.estado] ?? 'pending',
    priority: PRIORITY_TO_FRONT[raw.prioridad] ?? 'medium',
    dueDate: raw.fechaLimite,
    createdAt: raw.creadaEn,
    updatedAt: raw.actualizadaEn,
  };
}

function mapCreateToBackend(input: CreateTaskInput): Partial<BackendTask> {
  return {
    titulo: input.title,
    descripcion: input.description,
    estado: STATUS_TO_BACK[input.status],
    prioridad: PRIORITY_TO_BACK[input.priority],
    fechaLimite: input.dueDate,
  };
}

function mapUpdateToBackend(input: UpdateTaskInput): Partial<BackendTask> {
  const payload: Partial<BackendTask> = {};
  if (input.title !== undefined) payload.titulo = input.title;
  if (input.description !== undefined) payload.descripcion = input.description;
  if (input.status !== undefined) payload.estado = STATUS_TO_BACK[input.status];
  if (input.priority !== undefined) payload.prioridad = PRIORITY_TO_BACK[input.priority];
  if (input.dueDate !== undefined) payload.fechaLimite = input.dueDate;
  return payload;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    ...init,
  });

  if (!response.ok) {
    let message = `Error HTTP ${response.status}`;
    try {
      const body = (await response.json()) as { message?: string; error?: string };
      message = body.message || body.error || message;
    } catch {
      // Si no es JSON, conservamos el mensaje por defecto
    }
    throw new ApiError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const payload = (await response.json()) as ApiResponse<T> | T;
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as ApiResponse<T>).data;
  }
  return payload as T;
}

export const tasksApi = {
  list: async (): Promise<Task[]> => {
    const rows = await request<BackendTask[]>('/tasks');
    return rows.map(mapTaskFromBackend);
  },
  getById: async (id: string): Promise<Task> => {
    const row = await request<BackendTask>(`/tasks/${encodeURIComponent(id)}`);
    return mapTaskFromBackend(row);
  },
  create: async (input: CreateTaskInput): Promise<Task> => {
    const row = await request<BackendTask>('/tasks', {
      method: 'POST',
      body: JSON.stringify(mapCreateToBackend(input)),
    });
    return mapTaskFromBackend(row);
  },
  update: async (id: string, input: UpdateTaskInput): Promise<Task> => {
    const row = await request<BackendTask>(`/tasks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(mapUpdateToBackend(input)),
    });
    return mapTaskFromBackend(row);
  },
  remove: (id: string) =>
    request<void>(`/tasks/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
};
