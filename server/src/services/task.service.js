let tasks = [
  {
    id: "TSK-01",
    titulo: "Configurar arquitectura fullstack",
    descripcion: "Preparar Vite, TypeScript, Tailwind y Express por capas",
    estado: "completada",
    prioridad: "alta",
    fechaLimite: "2026-12-18",
    creadaEn: "2026-12-15T10:00:00.000Z",
  },
  {
    id: "TSK-02",
    titulo: "Implementar cliente HTTP tipado",
    descripcion: "Conectar React con los endpoints REST de /api/v1/tasks",
    estado: "en_progreso",
    prioridad: "alta",
    fechaLimite: "2026-12-20",
    creadaEn: "2026-12-16T09:00:00.000Z",
  },
  {
    id: "TSK-03",
    titulo: "Desplegar aplicación en Vercel",
    descripcion: "Configurar rutas de frontend y funciones serverless de API",
    estado: "pendiente",
    prioridad: "media",
    fechaLimite: "2026-12-22",
    creadaEn: "2026-12-16T11:30:00.000Z",
  },
];

export function getAllTasks({ estado, search } = {}) {
  return tasks.filter((task) => {
    const coincideEstado = !estado || estado === "todas" || task.estado === estado;
    const termino = search?.trim().toLowerCase();
    const coincideTexto =
      !termino ||
      task.titulo.toLowerCase().includes(termino) ||
      task.descripcion.toLowerCase().includes(termino);
    return coincideEstado && coincideTexto;
  });
}

export function getTaskById(id) {
  return tasks.find((task) => task.id === id) || null;
}

export function createTask({ titulo, descripcion = "", estado = "pendiente", prioridad = "media", fechaLimite }) {
  const nuevaTarea = {
    id: `TSK-${String(tasks.length + 1).padStart(2, "0")}-${Date.now().toString().slice(-3)}`,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    estado,
    prioridad,
    fechaLimite,
    creadaEn: new Date().toISOString(),
  };
  tasks = [nuevaTarea, ...tasks];
  return nuevaTarea;
}

export function updateTask(id, cambios) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  const actual = tasks[index];
  const actualizada = {
    ...actual,
    ...(cambios.titulo !== undefined ? { titulo: cambios.titulo.trim() } : {}),
    ...(cambios.descripcion !== undefined ? { descripcion: cambios.descripcion.trim() } : {}),
    ...(cambios.estado !== undefined ? { estado: cambios.estado } : {}),
    ...(cambios.prioridad !== undefined ? { prioridad: cambios.prioridad } : {}),
    ...(cambios.fechaLimite !== undefined ? { fechaLimite: cambios.fechaLimite } : {}),
  };

  tasks[index] = actualizada;
  return actualizada;
}

export function deleteTask(id) {
  const existe = tasks.some((task) => task.id === id);
  if (!existe) return false;
  tasks = tasks.filter((task) => task.id !== id);
  return true;
}
