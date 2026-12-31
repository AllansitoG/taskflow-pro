import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tasksApi } from '../api/client';
import type { Task } from '../types/task';

export function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    tasksApi
      .list()
      .then(setTasks)
      .catch((err) => setError(err instanceof Error ? err.message : 'Error al cargar tareas'))
      .finally(() => setLoading(false));
  }, []);

  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const completed = tasks.filter((t) => t.status === 'completed').length;

  const stats = [
    { label: 'Total', value: total, color: 'text-slate-900 dark:text-white' },
    { label: 'Pendientes', value: pending, color: 'text-amber-600 dark:text-amber-400' },
    { label: 'En progreso', value: inProgress, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Completadas', value: completed, color: 'text-emerald-600 dark:text-emerald-400' },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Resumen general de tus tareas en TaskFlow Pro.
          </p>
        </div>
        <Link
          to="/nueva-tarea"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          + Nueva tarea
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
            <p className={`mt-2 text-3xl font-bold ${stat.color}`}>
              {loading ? '—' : stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Acceso rápido
          </h2>
          <Link
            to="/tareas"
            className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Ver todas las tareas →
          </Link>
        </div>
      </div>
    </section>
  );
}
