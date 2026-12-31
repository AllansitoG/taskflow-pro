import { useEffect, useState } from 'react';
import type { Reminder } from '../types/reminder';

const STORAGE_KEY = 'taskflow-reminders-v1';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function useReminderAlerts() {
  const [activeToast, setActiveToast] = useState<Reminder | null>(null);

  useEffect(() => {
    const check = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const list = JSON.parse(raw) as Reminder[];
        const today = todayKey();
        const now = nowHHMM();
        let changed = false;

        const updated = list.map((r) => {
          if (r.done || r.notified || !r.time || r.date !== today) return r;
          if (r.time <= now) {
            changed = true;
            setActiveToast(r);

            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('TaskFlow Pro — Recordatorio', {
                body: `${r.time} · ${r.title}`,
                tag: r.id,
              });
            }
            return { ...r, notified: true };
          }
          return r;
        });

        if (changed) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        }
      } catch {
        // Ignorar JSON corrupto en localStorage
      }
    };

    check();
    const id = window.setInterval(check, 20_000);
    return () => window.clearInterval(id);
  }, []);

  return { activeToast, dismissToast: () => setActiveToast(null) };
}
