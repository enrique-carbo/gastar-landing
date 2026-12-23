import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import {
  DEMO_ACCOUNTS,
  DEMO_BOOKS,
  MOVEMENT_RECIPES,
  computeBalanceEffect,
  computeFlowDelta,
  formatMoney,
  formatSignedMoney,
  parseAmount,
  type AccountOption,
} from '../../data/gastarContent';
import { SectionWrapper } from '../ui/SectionWrapper';

const FLOW_TONE_CLASS = {
  income: 'text-teal-700 dark:text-teal-400',
  expense: 'text-expense-600 dark:text-expense-400',
  neutral: 'text-transfer-600 dark:text-transfer-400',
} as const;

function effectToneClass(account: AccountOption, effect: number): string {
  if (effect === 0) return 'text-zinc-600 dark:text-zinc-400';
  const favorable =
    account.type === 'Activo' || account.type === 'Ingreso' || account.type === 'Patrimonio'
      ? effect > 0
      : effect < 0;
  return favorable
    ? 'text-teal-700 dark:text-teal-400'
    : 'text-expense-600 dark:text-expense-400';
}

function flowValueClass(flowDelta: number): string {
  if (flowDelta > 0) return 'text-teal-700 dark:text-teal-400';
  if (flowDelta < 0) return 'text-expense-600 dark:text-expense-400';
  return 'text-zinc-500 dark:text-zinc-400';
}

interface SimulatedEntry {
  id: string;
  description: string;
  fromLabel: string;
  toLabel: string;
  amount: number;
  flowDelta: number;
  currency: string;
  symbol: string;
}

export function RecipesSimulatorSection() {
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(MOVEMENT_RECIPES[0].id);
  const [bookId, setBookId] = useState<string>('casa');
  const [fromId, setFromId] = useState<string>(MOVEMENT_RECIPES[0].fromId);
  const [toId, setToId] = useState<string>(MOVEMENT_RECIPES[0].toId);
  const [amountInput, setAmountInput] = useState<string>(
    String(MOVEMENT_RECIPES[0].defaultAmount)
  );
  const [description, setDescription] = useState<string>(MOVEMENT_RECIPES[0].description);
  const [entries, setEntries] = useState<SimulatedEntry[]>([]);

  const activeBook = DEMO_BOOKS.find((b) => b.id === bookId) ?? DEMO_BOOKS[0];
  const fromAccount = DEMO_ACCOUNTS.find((a) => a.id === fromId) ?? DEMO_ACCOUNTS[0];
  const toAccount = DEMO_ACCOUNTS.find((a) => a.id === toId) ?? DEMO_ACCOUNTS[2];
  const activeRecipe = MOVEMENT_RECIPES.find((r) => r.id === selectedRecipeId);

  const parsedAmount = useMemo(() => parseAmount(amountInput) ?? 0, [amountInput]);

  const sameAccountError = fromAccount.id === toAccount.id;
  const fractionalArsError =
    parsedAmount > 0 && activeBook.currency === 'ARS' && !Number.isInteger(parsedAmount);
  const invalidAmountError = parsedAmount <= 0 || fractionalArsError;
  const canSubmit = !sameAccountError && !invalidAmountError;

  const fromEffect = computeBalanceEffect(fromAccount, 'from', parsedAmount);
  const toEffect = computeBalanceEffect(toAccount, 'to', parsedAmount);
  const flowDelta = computeFlowDelta(fromAccount, toAccount, parsedAmount);

  const handleSelectRecipe = (recipeId: string) => {
    const recipe = MOVEMENT_RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;
    setSelectedRecipeId(recipe.id);
    setFromId(recipe.fromId);
    setToId(recipe.toId);
    const scaled =
      activeBook.currency === 'EUR'
        ? Math.max(15, Math.round(recipe.defaultAmount / 1000))
        : recipe.defaultAmount;
    setAmountInput(String(scaled));
    setDescription(recipe.description);
  };

  const handleBookSwitch = (nextBookId: string) => {
    setBookId(nextBookId);
    const nextBook = DEMO_BOOKS.find((b) => b.id === nextBookId) ?? DEMO_BOOKS[0];
    if (activeRecipe) {
      const scaled =
        nextBook.currency === 'EUR'
          ? Math.max(15, Math.round(activeRecipe.defaultAmount / 1000))
          : activeRecipe.defaultAmount;
      setAmountInput(String(scaled));
    }
  };

  const handleRegisterEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const newEntry: SimulatedEntry = {
      id: `${Date.now()}`,
      description: description.trim() || `${fromAccount.name} → ${toAccount.name}`,
      fromLabel: fromAccount.label,
      toLabel: toAccount.label,
      amount: parsedAmount,
      flowDelta,
      currency: activeBook.currency,
      symbol: activeBook.symbol,
    };
    setEntries((prev) => [newEntry, ...prev].slice(0, 4));
  };

  return (
    <SectionWrapper id="recetas">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Recetas y vista previa en vivo
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
            style={{ textWrap: 'balance' }}
          >
            Un monto siempre positivo. La dirección explica el movimiento.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Elegí una receta común o combiná cuentas manualmente para ver el{' '}
            <span className="font-medium text-zinc-900 dark:text-zinc-200">
              Efecto sobre el saldo
            </span>{' '}
            tal como lo muestra GASTAR antes de guardar un asiento.
          </p>
        </div>

        <div
          role="group"
          aria-label="Libro de ejemplo del simulador"
          className="inline-flex items-center self-start rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {DEMO_BOOKS.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => handleBookSwitch(book.id)}
              aria-pressed={bookId === book.id}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                bookId === book.id
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Libro {book.name} ({book.currency})
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Simulator first on mobile; right column on desktop */}
        <div className="flex flex-col gap-6 lg:order-2 lg:col-span-6">
          <form
            onSubmit={handleRegisterEntry}
            className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
              <div>
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Simulador de nuevo asiento
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  Libro activo: {activeBook.name} · {activeBook.currency}
                </p>
              </div>
              {entries.length > 0 && (
                <button
                  type="button"
                  onClick={() => setEntries([])}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 whitespace-nowrap shrink-0 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Limpiar lista
                </button>
              )}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sim-amount"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Monto ({activeBook.currency})
                </label>
                <input
                  id="sim-amount"
                  type="text"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Ej. 18500"
                  aria-invalid={invalidAmountError}
                  aria-describedby="sim-amount-hint"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm tabular-nums text-zinc-950 transition-colors focus:border-teal-700 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-teal-400"
                />
                <p
                  id="sim-amount-hint"
                  aria-live="polite"
                  className="mt-1.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400"
                >
                  {parsedAmount > 0 && !fractionalArsError
                    ? `Se interpreta como ${formatMoney(
                        parsedAmount,
                        activeBook.symbol,
                        activeBook.currency
                      )}`
                    : fractionalArsError
                      ? 'ARS opera con montos enteros, sin centavos.'
                      : `Ej.: 18500 o 18.500${
                          activeBook.currency === 'EUR' ? '; para centavos, 18,50' : ''
                        }`}
                </p>
              </div>

              <div>
                <label
                  htmlFor="sim-desc"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Descripción (opcional)
                </label>
                <input
                  id="sim-desc"
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Concepto breve"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-950 transition-colors focus:border-teal-700 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-teal-400"
                />
              </div>

              <div>
                <label
                  htmlFor="sim-from"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Desde (origen)
                </label>
                <select
                  id="sim-from"
                  value={fromId}
                  onChange={(e) => {
                    setFromId(e.target.value);
                    setSelectedRecipeId('');
                  }}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-950 transition-colors focus:border-teal-700 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-teal-400"
                >
                  {DEMO_ACCOUNTS.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sim-to"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Hacia (destino)
                </label>
                <select
                  id="sim-to"
                  value={toId}
                  onChange={(e) => {
                    setToId(e.target.value);
                    setSelectedRecipeId('');
                  }}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-950 transition-colors focus:border-teal-700 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-teal-400"
                >
                  {DEMO_ACCOUNTS.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Validation or Live Balance Effect Preview */}
            {sameAccountError || invalidAmountError ? (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-warning-400"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {sameAccountError
                    ? 'Origen y destino deben ser cuentas distintas del mismo libro.'
                    : fractionalArsError
                      ? 'En libros en ARS ingresá un monto entero, sin centavos.'
                      : 'Ingresá un monto positivo válido (por ejemplo 18500 o 18.500).'}
                </span>
              </div>
            ) : (
              <div
                aria-live="polite"
                className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    Efecto sobre el saldo
                  </span>
                  <span className="tabular-nums">
                    Flujo:{' '}
                    <strong className={flowDelta === 0 ? 'text-zinc-900 dark:text-zinc-100' : flowValueClass(flowDelta)}>
                      {flowDelta === 0
                        ? '0 (sin cambio)'
                        : formatSignedMoney(
                            flowDelta,
                            activeBook.symbol,
                            activeBook.currency
                          )}
                    </strong>
                  </span>
                </div>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Origen · {fromAccount.type}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {fromAccount.label}
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold tabular-nums ${effectToneClass(
                        fromAccount,
                        fromEffect
                      )}`}
                    >
                      {fromEffect >= 0 ? '+' : ''}
                      {formatMoney(fromEffect, activeBook.symbol, activeBook.currency)}
                    </p>
                  </div>

                  <div className="rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Destino · {toAccount.type}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {toAccount.label}
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold tabular-nums ${effectToneClass(
                        toAccount,
                        toEffect
                      )}`}
                    >
                      {toEffect >= 0 ? '+' : ''}
                      {formatMoney(toEffect, activeBook.symbol, activeBook.currency)}
                    </p>
                  </div>
                </div>

                <p className="mt-3 border-t border-zinc-200 pt-3 text-[11px] leading-snug text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  Signo natural: en Pasivos, Patrimonio e Ingresos el saldo se invierte (+ indica
                  más deuda, patrimonio o ingreso).
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              Simular registro de asiento
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Simulated recent entries log */}
          {entries.length > 0 && (
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 animate-fade-up">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Asientos simulados en esta sesión ({entries.length})
              </p>
              <div className="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-4 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 font-medium text-zinc-900 dark:text-zinc-100">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                        <span className="truncate">{entry.description}</span>
                      </p>
                      <p className="mt-0.5 truncate font-mono text-zinc-500 dark:text-zinc-400">
                        {entry.fromLabel} → {entry.toLabel}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                        {formatMoney(entry.amount, entry.symbol, entry.currency)}
                      </p>
                      <p
                        className={`tabular-nums ${
                          entry.flowDelta === 0
                            ? 'text-zinc-500 dark:text-zinc-400'
                            : flowValueClass(entry.flowDelta)
                        }`}
                      >
                        Flujo:{' '}
                        {entry.flowDelta === 0
                          ? '0'
                          : formatSignedMoney(
                              entry.flowDelta,
                              entry.symbol,
                              entry.currency
                            )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recipes list: left column on desktop, below simulator on mobile */}
        <div className="lg:order-1 lg:col-span-6">
          <p className="mb-2.5 text-xs font-medium text-zinc-500 lg:hidden dark:text-zinc-400">
            Recetas comunes
          </p>
          <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
            {MOVEMENT_RECIPES.map((recipe) => {
              const fromAcc = DEMO_ACCOUNTS.find((a) => a.id === recipe.fromId);
              const toAcc = DEMO_ACCOUNTS.find((a) => a.id === recipe.toId);
              const isSelected = selectedRecipeId === recipe.id;

              return (
                <button
                  key={recipe.id}
                  type="button"
                  onClick={() => handleSelectRecipe(recipe.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-col gap-1.5 px-5 py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-teal-50/70 dark:bg-teal-950/25'
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {recipe.title}
                    </span>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        FLOW_TONE_CLASS[recipe.flowTone]
                      }`}
                    >
                      {recipe.flowImpactLabel}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-teal-700 dark:text-teal-400">
                    {fromAcc?.label} → {toAcc?.label}
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {recipe.why}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
