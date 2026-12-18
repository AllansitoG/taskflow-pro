import * as taskService from "../services/task.service.js";

const ESTADOS_VALIDOS = ["pendiente", "en_progreso", "completada"];
const PRIORIDADES_VALIDAS = ["baja", "media", "alta"];

export function listTasks(req, res) {
  const { estado, search } = req.query;
  const data = taskService.getAllTasks({ estado, search });
  res.status(200).json({ ok: true, data });
}

export function getTask(req, res) {
  const task = taskService.getTaskById(req.params.id);
  if (!task) {
    return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
  }
  res.status(200).json({ ok: true, data: task });
}

export function createTask(req, res) {
  const { titulo, descripcion, estado, prioridad, fechaLimite } = req.body;

  if (!titulo || typeof titulo !== "string" || titulo.trim().length < 3) {
    return res.status(400).json({
      ok: false,
      error: "El título es obligatorio y debe tener al menos 3 caracteres",
    });
  }

  if (!fechaLimite || typeof fechaLimite !== "string") {
    return res.status(400).json({
      ok: false,
      error: "La fecha límite es obligatoria",
    });
  }

  if (estado && !ESTADOS_VALIDOS.includes(estado)) {
    return res.status(400).json({ ok: false, error: "Estado no válido" });
  }

  if (prioridad && !PRIORIDADES_VALIDAS.includes(prioridad)) {
    return res.status(400).json({ ok: false, error: "Prioridad no válida" });
  }

  const creada = taskService.createTask({ titulo, descripcion, estado, prioridad, fechaLimite });
  res.status(201).json({ ok: true, data: creada });
}

export function updateTask(req, res) {
  const { estado, prioridad } = req.body;

  if (estado && !ESTADOS_VALIDOS.includes(estado)) {
    return res.status(400).json({ ok: false, error: "Estado no válido" });
  }

  if (prioridad && !PRIORIDADES_VALIDAS.includes(prioridad)) {
    return res.status(400).json({ ok: false, error: "Prioridad no válida" });
  }

  const actualizada = taskService.updateTask(req.params.id, req.body);
  if (!actualizada) {
    return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
  }

  res.status(200).json({ ok: true, data: actualizada });
}

export function deleteTask(req, res) {
  const eliminada = taskService.deleteTask(req.params.id);
  if (!eliminada) {
    return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
  }
  res.status(200).json({ ok: true, data: { id: req.params.id } });
}
