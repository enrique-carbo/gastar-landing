import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Lock,
  Moon,
  Sun,
  Unlock,
} from 'lucide-react';
import {
  DEMO_ACCOUNTS,
  DEMO_BOOKS,
  GITHUB_REPO_URL,
  TRUST_PILLARS,
  formatMoney,
} from '../../data/gastarContent';
import type { ThemeMode } from '../../hooks/useTheme';
import { GastarLogo } from '../ui/GastarLogo';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenGuide: () => void;
}

const PREVIEW_ROOTS = [
  { id: 'Activos', label: 'Activos', type: 'Activo' },
  { id: 'Pasivos', label: 'Pasivos', type: 'Pasivo' },
  { id: 'Ingresos', label: 'Ingresos', type: 'Ingreso' },
  { id: 'Gastos', label: 'Gastos', type: 'Gasto' },
] as const;

export function HeroSection({ theme, onToggleTheme, onOpenGuide }: HeroSectionProps) {
  const [selectedBookId, setSelectedBookId] = useState<string>('casa');
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [expandedRoots, setExpandedRoots] = useState<Record<string, boolean>>({
    Activos: true,
    Pasivos: false,
    Ingresos: false,
    Gastos: true,
  });

  const activeBook = DEMO_BOOKS.find((b) => b.id === selectedBookId) ?? DEMO_BOOKS[0];
  const netFlow = activeBook.initialIncome - activeBook.initialExpense;

  const toggleRoot = (rootId: string) => {
    setExpandedRoots((prev) => ({ ...prev, [rootId]: !prev[rootId] }));
  };

  return (
    <section className="pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Proposition + Theme & Guide controls */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                Offline-first <span aria-hidden="true">·</span> Mobile-first{' '}
                <span aria-hidden="true">·</span> Sin servidor ni cuentas
              </p>

              <h1
                className="mt-4 max-w-xl font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Tus gastos personales, cifrados en tu dispositivo.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                GASTAR ordena tus finanzas por libros, árbol de cuentas y asientos con dirección.
                Sin nube, sin sincronización oculta y con base SQLCipher protegida por tu
                contraseña maestra.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#descargar"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 whitespace-nowrap shrink-0 dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  Descargar GASTAR
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#recetas"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:bg-zinc-100 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Probar simulador
                </a>
              </div>
            </div>

            {/* Hero utility strip: Theme Switch + Full User Guide trigger + GitHub */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <div
                  role="group"
                  aria-label="Tema de la interfaz"
                  className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <button
                    type="button"
                    onClick={() => theme === 'dark' && onToggleTheme()}
                    className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      theme === 'light'
                        ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    Claro
                  </button>
                  <button
                    type="button"
                    onClick={() => theme === 'light' && onToggleTheme()}
                    className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      theme === 'dark'
                        ? 'bg-zinc-800 text-zinc-50 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Oscuro
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="inline-flex min-h-10 items-center gap-1.5 px-2 text-xs font-medium text-zinc-600 transition-colors hover:text-teal-700 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 dark:text-zinc-400 dark:hover:text-teal-400"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Leer guía de usuario
                </button>
              </div>

              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-zinc-500 transition-colors hover:text-zinc-900 whitespace-nowrap shrink-0 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                github.com/enrique-carbo/gastar
              </a>
            </div>
          </div>

          {/* Right column: Interactive Live Vault & Resumen Preview */}
          <div className="lg:col-span-6 flex">
            <div className="flex w-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              {/* Simulated App Header Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="flex items-center gap-2">
                  <GastarLogo size={20} />
                  <span className="font-display text-xs font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    Resumen
                  </span>
                  <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                    /
                  </span>
                  <div
                    role="group"
                    aria-label="Seleccionar libro de ejemplo"
                    className="inline-flex items-center rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    {DEMO_BOOKS.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => setSelectedBookId(book.id)}
                        className={`rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          selectedBookId === book.id
                            ? 'bg-teal-700 text-white dark:bg-teal-600'
                            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {book.name} · {book.currency}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label="Alternar tema claro u oscuro"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-3.5 w-3.5" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLocked((prev) => !prev)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    {isLocked ? (
                      <>
                        <Unlock className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                        Desbloquear
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        Bloquear
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Body: Either Locked Vault Screen or Live Resumen Screen */}
              {isLocked ? (
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center animate-fade-up">
                  <GastarLogo size={44} />
                  <h2 className="mt-4 font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    Desbloquear bóveda
                  </h2>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    La base SQLCipher se cerró y la clave derivada fue descartada de la memoria.
                    Solo la sal vive en <span className="font-mono">boveda.json</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsLocked(false)}
                    className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    Abrir vista de ejemplo
                  </button>
                </div>
              ) : (
                <div className="flex flex-1 flex-col justify-between p-5 animate-fade-up">
                  <div>
                    {/* Cashflow KPIs for selected book */}
                    <div className="grid grid-cols-3 gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">Ingresos</p>
                        <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-zinc-950 sm:text-base dark:text-zinc-50">
                          {formatMoney(activeBook.initialIncome, activeBook.symbol, activeBook.currency)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">Gastos</p>
                        <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-zinc-950 sm:text-base dark:text-zinc-50">
                          {formatMoney(activeBook.initialExpense, activeBook.symbol, activeBook.currency)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">Flujo</p>
                        <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-teal-700 sm:text-base dark:text-teal-400">
                          +{formatMoney(netFlow, activeBook.symbol, activeBook.currency)}
                        </p>
                      </div>
                    </div>

                    {/* Expandable Account Tree */}
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                        <span>Árbol de saldos ({activeBook.currency})</span>
                        <span>Signo natural</span>
                      </div>

                      <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                        {PREVIEW_ROOTS.map((root) => {
                          const children = DEMO_ACCOUNTS.filter((a) => a.root === root.id);
                          const total = children.reduce(
                            (sum, acc) => sum + (activeBook.balances[acc.id] ?? 0),
                            0
                          );
                          const isExpanded = expandedRoots[root.id];

                          return (
                            <div key={root.id} className="py-2">
                              <button
                                type="button"
                                onClick={() => toggleRoot(root.id)}
                                aria-expanded={isExpanded}
                                className="flex w-full items-center justify-between py-1 text-left transition-colors hover:text-teal-700 dark:hover:text-teal-400"
                              >
                                <span className="flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                  {isExpanded ? (
                                    <ChevronDown className="h-4 w-4 text-zinc-400" />
                                  ) : (
                                    <ChevronRight className="h-4 w-4 text-zinc-400" />
                                  )}
                                  {root.label}
                                </span>
                                <span className="font-mono text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                                  {formatMoney(total, activeBook.symbol, activeBook.currency)}
                                </span>
                              </button>

                              {isExpanded && (
                                <div className="mt-1 space-y-1 pl-5">
                                  {children.map((child) => (
                                    <div
                                      key={child.id}
                                      className="flex items-center justify-between py-0.5 text-xs text-zinc-600 dark:text-zinc-400"
                                    >
                                      <span>{child.name}</span>
                                      <span className="font-mono tabular-nums">
                                        {formatMoney(
                                          activeBook.balances[child.id] ?? 0,
                                          activeBook.symbol,
                                          activeBook.currency
                                        )}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    <span>Transferencias y pagos de tarjeta excluidos del flujo</span>
                    <a
                      href="#recetas"
                      className="font-medium text-teal-700 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 dark:text-teal-400"
                    >
                      Nuevo asiento →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column architecture strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.label} className="bg-white px-5 py-4 dark:bg-zinc-900/90">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{pillar.label}</p>
              <p className="mt-1 font-display text-sm font-semibold text-zinc-950 sm:text-base dark:text-zinc-50">
                {pillar.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
