export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string; // ISO date string (YYYY-MM-DD o ISO completo)
  createdAt: string;
  updatedAt?: string;
}

// Para crear una tarea (el backend asigna id y fechas)
export type CreateTaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;

// Para ediciones parciales con Partial<T>
export type UpdateTaskInput = Partial<CreateTaskInput>;

// Estado estándar para peticiones en hooks/vistas
export interface AsyncState<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

// Respuesta genérica por si tu API envuelve datos o devuelve error
export interface ApiResponse<T> {
  data: T;
  message?: string;
}
