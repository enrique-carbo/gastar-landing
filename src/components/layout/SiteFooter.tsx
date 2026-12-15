import { Moon, Sun } from 'lucide-react';
import { GITHUB_REPO_URL } from '../../data/gastarContent';
import type { ThemeMode } from '../../hooks/useTheme';
import { GastarLogo } from '../ui/GastarLogo';

interface SiteFooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function SiteFooter({ theme, onToggleTheme }: SiteFooterProps) {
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

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-600 dark:text-zinc-400">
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
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                Modo claro
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                Modo oscuro
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
