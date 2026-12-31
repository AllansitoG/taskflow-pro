import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tasksApi } from '../api/client';
import { DataTable, type Column } from '../components/DataTable';
import type { Task, TaskStatus, UpdateTaskInput } from '../types/task';

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Pendiente',
  in_progress: 'En progreso',
  completed: 'Completada',
};

export function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tasksApi.list();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar las tareas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTasks();
  }, []);

  const handlePatchTask = async (id: string, patch: UpdateTaskInput) => {
    setBusyId(id);
    setError(null);
    try {
      const updated = await tasksApi.update(id, patch);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar la tarea');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await tasksApi.remove(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar la tarea');
    } finally {
      setBusyId(null);
    }
  };

  const columns: Column<Task>[] = [
    { key: 'title', header: 'Título' },
    {
      key: 'priority',
      header: 'Prioridad',
      render: (task) => <span className="uppercase">{task.priority}</span>,
    },
    {
      key: 'status',
      header: 'Estado',
      render: (task) => (
        <select
          value={task.status}
          disabled={busyId === task.id}
          onChange={(e) =>
            void handlePatchTask(task.id, { status: e.target.value as TaskStatus })
          }
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: 'dueDate',
      header: 'Vencimiento',
      render: (task) => task.dueDate ?? '—',
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tareas</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Gestiona estados con edición parcial y elimina tareas.
          </p>
        </div>
        <Link
          to="/nueva-tarea"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          + Nueva tarea
        </Link>
      </div>

      <DataTable
        data={tasks}
        columns={columns}
        loading={loading}
        error={error}
        emptyMessage="Todavía no hay tareas creadas."
        actions={(task) => (
          <button
            type="button"
            disabled={busyId === task.id}
            onClick={() => void handleDelete(task.id)}
            className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
          >
            Eliminar
          </button>
        )}
      />
    </section>
  );
}
