import { Coffee } from 'lucide-react';
import { CAFECITO_URL, GITHUB_REPO_URL } from '../../data/gastarContent';
import { GastarLogo } from '../ui/GastarLogo';

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 py-12 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            <GastarLogo size={22} />
            <span>GASTAR</span>
          </a>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            Gestor de gastos personales offline-first · GPL-3.0-only · Sin analíticas ni cookies de rastreo.
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie"
          className="flex flex-wrap items-center gap-6 text-xs text-zinc-600 dark:text-zinc-400"
        >
          <a
            href="#conceptos"
            className="transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
          >
            Conceptos
          </a>
          <a
            href="#recetas"
            className="transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
          >
            Recetas
          </a>
          <a
            href="#boveda"
            className="transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
          >
            Bóveda
          </a>
          <a
            href={CAFECITO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
          >
            <Coffee className="h-3.5 w-3.5 text-warning-700 dark:text-warning-400" aria-hidden="true" />
            Cafecito
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
