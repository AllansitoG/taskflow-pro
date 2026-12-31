import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
        Página no encontrada
      </h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        La ruta que buscas no existe o se ha movido.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        Volver al Dashboard
      </Link>
    </section>
  );
}
