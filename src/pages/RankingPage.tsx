import type { RankingEntry } from '../types/ranking';

const MOCK_RANKING: RankingEntry[] = [
  {
    id: 'USR-01',
    name: 'Tú',
    completedTasks: 14,
    points: 280,
    medal: 'gold',
    streakDays: 6,
  },
  {
    id: 'USR-02',
    name: 'Compi',
    completedTasks: 11,
    points: 220,
    medal: 'silver',
    streakDays: 4,
  },
  {
    id: 'USR-03',
    name: 'Invitado',
    completedTasks: 8,
    points: 160,
    medal: 'bronze',
    streakDays: 2,
  },
];

const MEDAL_CONFIG = {
  gold: {
    label: 'Oro',
    icon: '🥇',
    className:
      'text-amber-700 bg-amber-100 border-amber-300 dark:text-amber-400 dark:bg-amber-400/10 dark:border-amber-400/30',
  },
  silver: {
    label: 'Plata',
    icon: '🥈',
    className:
      'text-slate-700 bg-slate-100 border-slate-300 dark:text-slate-300 dark:bg-slate-300/10 dark:border-slate-300/30',
  },
  bronze: {
    label: 'Bronce',
    icon: '🥉',
    className:
      'text-orange-700 bg-orange-100 border-orange-300 dark:text-orange-400 dark:bg-orange-400/10 dark:border-orange-400/30',
  },
  none: {
    label: '—',
    icon: '',
    className:
      'text-slate-600 bg-slate-100 border-slate-300 dark:text-slate-400 dark:bg-slate-400/10 dark:border-slate-400/20',
  },
};

export function RankingPage() {
  const sorted = [...MOCK_RANKING].sort((a, b) => b.points - a.points);
  const currentMonth = new Intl.DateTimeFormat('es-ES', {
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Ranking mensual</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Clasificación de {currentMonth} basada en tareas completadas.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-indigo-300 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          Temporada activa
        </span>
      </div>

      {/* Podio Top 3 */}
      <div className="grid gap-4 md:grid-cols-3">
        {sorted.slice(0, 3).map((entry, index) => {
          const medal = MEDAL_CONFIG[entry.medal];
          return (
            <article
              key={entry.id}
              className={`rounded-xl border p-5 text-slate-900 transition dark:text-slate-100 ${
                index === 0
                  ? 'border-amber-300 bg-amber-50 dark:border-amber-400/40 dark:bg-amber-400/5'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  #{index + 1}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${medal.className}`}
                >
                  <span>{medal.icon}</span>
                  <span>{medal.label}</span>
                </span>
              </div>

              <h2 className="mt-4 text-lg font-semibold">{entry.name}</h2>
              <p className="mt-1 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {entry.points}{' '}
                <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                  pts
                </span>
              </p>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{entry.completedTasks} tareas completadas</span>
                <span>Racha: {entry.streakDays}d</span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tabla completa */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Pos.</th>
                <th className="px-4 py-3">Usuario</th>
                <th className="px-4 py-3">Medalla</th>
                <th className="px-4 py-3">Completadas</th>
                <th className="px-4 py-3 text-right">Puntos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800 dark:divide-slate-800/70 dark:text-slate-200">
              {sorted.map((entry, index) => {
                const medal = MEDAL_CONFIG[entry.medal];
                return (
                  <tr
                    key={entry.id}
                    className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-3 font-medium">#{index + 1}</td>
                    <td className="px-4 py-3 font-medium">{entry.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs ${medal.className}`}
                      >
                        <span>{medal.icon}</span>
                        <span>{medal.label}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {entry.completedTasks}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-indigo-600 dark:text-indigo-400">
                      {entry.points}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
