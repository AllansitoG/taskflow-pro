import { useEffect, useMemo, useState } from 'react';
import type { Reminder } from '../types/reminder';

const STORAGE_KEY = 'taskflow-reminders-v1';

function toDateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function CalendarPage() {
  const todayKey = toDateKey(new Date());
  const [cursor, setCursor] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('09:00');
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Reminder[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
  }, [reminders]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const daysGrid = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Lunes = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ key: string | null; day: number | null }> = [];

    for (let i = 0; i < startOffset; i++) cells.push({ key: null, day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ key: toDateKey(new Date(year, month, d)), day: d });
    }
    return cells;
  }, [year, month]);

  const countByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of reminders) {
      if (!r.done) map.set(r.date, (map.get(r.date) ?? 0) + 1);
    }
    return map;
  }, [reminders]);

  const dayReminders = reminders.filter((r) => r.date === selectedDate);
  const todayPending = reminders.filter((r) => r.date === todayKey && !r.done);

  const addReminder = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    setReminders((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        date: selectedDate,
        time: time || undefined,
        title: clean,
        done: false,
      },
    ]);
    setTitle('');
  };

  const toggleDone = (id: string) =>
  setReminders((prev) =>
    prev.map((r) => {
      if (r.id !== id) return r;
      const nextDone = !r.done;
      return { ...r, done: nextDone, notified: nextDone ? r.notified : false };
    })
  );

  const removeReminder = (id: string) =>
    setReminders((prev) => prev.filter((r) => r.id !== id));

  const requestBrowserAlerts = async () => {
    if (!('Notification' in window)) return;
    await Notification.requestPermission();
  };

  const monthLabel = new Intl.DateTimeFormat('es-ES', {
    month: 'long',
    year: 'numeric',
  }).format(cursor);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Calendario y recordatorios</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Planifica fechas clave y guarda avisos locales en tu navegador.
          </p>
        </div>
        <button
          type="button"
          onClick={requestBrowserAlerts}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Activar avisos del navegador
        </button>
      </div>

      {todayPending.length > 0 && (
        <div className="rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-3 text-sm text-indigo-950 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-200">
          Tienes <strong>{todayPending.length}</strong> recordatorio(s) pendiente(s) para hoy.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold capitalize">{monthLabel}</h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCursor(new Date(year, month - 1, 1))}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs dark:border-slate-700"
              >
                Ant.
              </button>
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  setCursor(now);
                  setSelectedDate(toDateKey(now));
                }}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs dark:border-slate-700"
              >
                Hoy
              </button>
              <button
                type="button"
                onClick={() => setCursor(new Date(year, month + 1, 1))}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs dark:border-slate-700"
              >
                Sig.
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
            {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1">
            {daysGrid.map((cell, idx) => {
              if (!cell.key || !cell.day) return <div key={`empty-${idx}`} className="h-12" />;
              const isSelected = cell.key === selectedDate;
              const isToday = cell.key === todayKey;
              const pending = countByDate.get(cell.key) ?? 0;

              return (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => setSelectedDate(cell.key!)}
                  className={`relative flex h-12 flex-col items-center justify-center rounded-lg border text-sm transition ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 font-semibold text-white'
                      : isToday
                        ? 'border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-500/50 dark:bg-indigo-500/15 dark:text-indigo-200'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{cell.day}</span>
                  {pending > 0 && (
                    <span
                      className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-amber-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-base font-semibold">Recordatorios — {selectedDate}</h2>

          <form onSubmit={addReminder} className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nuevo recordatorio..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Añadir
            </button>
          </form>

          <ul className="mt-4 space-y-2">
            {dayReminders.length === 0 ? (
              <li className="text-sm text-slate-500 dark:text-slate-400">
                Sin recordatorios para este día.
              </li>
            ) : (
              dayReminders.map((r) => (
                <li
                  key={r.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-800"
                >
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={r.done}
                      onChange={() => toggleDone(r.id)}
                    />
                    {r.time && (
                      <span className="font-mono text-xs text-slate-500">{r.time}</span>
                    )}
                    <span className={r.done ? 'line-through opacity-60' : ''}>{r.title}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => removeReminder(r.id)}
                    className="text-xs text-rose-600 hover:underline dark:text-rose-400"
                  >
                    Borrar
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
