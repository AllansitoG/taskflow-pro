import { useReminderAlerts } from '../hooks/useReminderAlerts';

export function ReminderWatcher() {
  const { activeToast, dismissToast } = useReminderAlerts();

  if (!activeToast) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 w-full max-w-sm rounded-xl border border-indigo-300 bg-white p-4 text-slate-900 shadow-lg dark:border-indigo-500/40 dark:bg-slate-900 dark:text-slate-100">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Recordatorio {activeToast.time ? `· ${activeToast.time}` : ''}
          </p>
          <p className="mt-1 text-sm font-medium">{activeToast.title}</p>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
