import { useState } from 'react';
import { BookMarked, FolderTree, ArrowLeftRight } from 'lucide-react';
import { ACCOUNT_TYPES_META } from '../../data/gastarContent';
import { SectionWrapper } from '../ui/SectionWrapper';

const CORE_IDEAS = [
  {
    number: '01',
    title: 'Libro',
    icon: BookMarked,
    summary:
      'Un grupo independiente con nombre, moneda única y su propio árbol de cuentas. Por ejemplo Casa, Negocio o Viaje 2026.',
    note: 'No hay conversión automática dentro de un libro: el Resumen separa tarjetas por moneda para nunca mezclarlas.',
  },
  {
    number: '02',
    title: 'Cuenta',
    icon: FolderTree,
    summary:
      'Es a la vez dónde está el dinero y cómo lo clasificás. No existe un “Efectivo” separado por categoría: es la misma cuenta.',
    note: 'Al crear un libro se siembran cinco raíces protegidas. Podés plegarlas con el chevron sin archivar ni borrar cuentas.',
  },
  {
    number: '03',
    title: 'Asiento',
    icon: ArrowLeftRight,
    summary:
      'Movimiento desde una cuenta origen hacia una cuenta destino con monto siempre positivo. La dirección la dan las cuentas.',
    note: 'Antes de guardar ves el efecto exacto sobre cada saldo para no memorizar signos contables.',
  },
];

export function ConceptsSection() {
  const [selectedType, setSelectedType] = useState<string>('Activo');

  const activeMeta =
    ACCOUNT_TYPES_META.find((item) => item.type === selectedType) ?? ACCOUNT_TYPES_META[0];

  return (
    <SectionWrapper id="conceptos">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          Modelo mental minimalista
        </p>
        <h2
          className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
          style={{ textWrap: 'balance' }}
        >
          Tres ideas que ordenan tus finanzas sin planillas infinitas.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          GASTAR evita la burocracia de la contabilidad formal y también la ambigüedad de anotar
          números sueltos con signo menos.
        </p>
      </div>

      {/* 3 Core Concepts */}
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {CORE_IDEAS.map((idea) => {
          const Icon = idea.icon;
          return (
            <div
              key={idea.number}
              className="flex flex-col justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">
                    {idea.number}
                  </span>
                  <Icon className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                  {idea.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {idea.summary}
                </p>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-500">
                {idea.note}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive 5 Root Account Types Explorer */}
      <div className="mt-16 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Cinco raíces sembradas por libro
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Están protegidas: podés renombrarlas y crear subcuentas debajo, pero nunca borrarlas ni
              archivarlas. Seleccioná un tipo para ver su convención de saldo natural.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tipos de cuenta en GASTAR"
            className="flex flex-wrap gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950"
          >
            {ACCOUNT_TYPES_META.map((item) => {
              const isActive = item.type === selectedType;
              return (
                <button
                  key={item.type}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedType(item.type)}
                  className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-teal-700 text-white dark:bg-teal-600'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {item.rootName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-3 dark:border-zinc-800">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Para qué sirve</p>
            <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
              {activeMeta.purpose}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Subcuentas habituales</p>
            <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
              {activeMeta.examples}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Signo natural en Resumen</p>
            <p className="mt-1.5 font-mono text-xs font-medium text-teal-700 sm:text-sm dark:text-teal-400">
              {activeMeta.naturalSign}
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
