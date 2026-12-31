import { AuroraBackground } from './components/AuroraBackground';
import { ReminderWatcher } from './components/ReminderWatcher';
import { CalendarPage } from './pages/CalendarPage';
import { useAuth } from './context/AuthContext';
import { LofiPlayer } from './components/LofiPlayer';
import { RankingPage } from './pages/RankingPage';
import { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { NewTaskPage } from './pages/NewTaskPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TasksPage } from './pages/TasksPage';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('taskflow-theme');
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialAurora(): boolean {
  try {
    return localStorage.getItem('taskflow-aurora-v1') === 'true';
  } catch {
    return false;
  }
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [aurora, setAurora] = useState<boolean>(getInitialAurora);
  const { user, users, selectUser } = useAuth();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('taskflow-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('taskflow-aurora-v1', String(aurora));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [aurora]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleAurora = () => {
    setAurora((prev) => !prev);
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
    }`;

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        {aurora && <AuroraBackground />}

        <header className="relative z-10 border-b border-slate-200 bg-white/85 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/85">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
            <div className="flex items-center gap-6">
              <span className="text-lg font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
                TaskFlow Pro
              </span>
              <nav className="flex items-center gap-1">
                <NavLink to="/calendario" className={navClass}>
                  Calendario
                </NavLink>
                <NavLink to="/ranking" className={navClass}>
                  Ranking
                </NavLink>
                <NavLink to="/" end className={navClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/tareas" className={navClass}>
                  Tareas
                </NavLink>
                <NavLink to="/nueva-tarea" className={navClass}>
                  Nueva tarea
                </NavLink>
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={user.id}
                onChange={(e) => selectUser(e.target.value)}
                aria-label="Perfil activo"
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={toggleAurora}
                aria-pressed={aurora}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  aurora
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                Aurora
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-5xl px-4 py-8">
          <Routes>
            <Route path="/calendario" element={<CalendarPage />} />
            <Route path="/ranking" element={<RankingPage />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/tareas" element={<TasksPage />} />
            <Route path="/nueva-tarea" element={<NewTaskPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <LofiPlayer />
        <ReminderWatcher />
      </div>
    </BrowserRouter>
  );
}

export default App;
