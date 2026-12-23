import { useState } from 'react';
import { ArrowUpRight, Check, Coffee, Monitor, Smartphone, Terminal, Code2 } from 'lucide-react';
import {
  CAFECITO_URL,
  LATEST_VERSION,
  PLATFORM_RELEASES,
  RELEASE_HIGHLIGHTS,
  type PlatformRelease,
} from '../../data/gastarContent';
import { SectionWrapper } from '../ui/SectionWrapper';

const PLATFORM_ICONS: Record<PlatformRelease['id'], typeof Terminal> = {
  linux: Terminal,
  windows: Monitor,
  android: Smartphone,
  source: Code2,
};

export function DownloadCtaSection() {
  const [selectedId, setSelectedId] = useState<PlatformRelease['id']>('linux');

  const activePlatform =
    PLATFORM_RELEASES.find((p) => p.id === selectedId) ?? PLATFORM_RELEASES[0];
  const ActiveIcon = PLATFORM_ICONS[activePlatform.id];
  const isSource = activePlatform.id === 'source';

  return (
    <SectionWrapper id="descargar">
      <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              Última versión {LATEST_VERSION} · Disponible para escritorio y móvil
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              Instalalo una vez. Tus datos quedan con vos para siempre.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Elegí tu plataforma para revisar los detalles de instalación, ruta de archivos en
              disco y enlace directo a las versiones oficiales en GitHub.
            </p>

            {/* Platform segmented tabs */}
            <div
              role="group"
              aria-label="Seleccionar plataforma de descarga"
              className="mt-6 flex flex-wrap gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950"
            >
              {PLATFORM_RELEASES.map((platform) => {
                const isActive = platform.id === selectedId;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(platform.id)}
                    className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-teal-700 text-white dark:bg-teal-600'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {platform.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                Novedades de {LATEST_VERSION}
              </p>
              <ul className="mt-2.5 space-y-2">
                {RELEASE_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {activePlatform.format}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {isSource ? 'Código fuente de GASTAR' : `GASTAR para ${activePlatform.name}`}
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-teal-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-teal-400">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {isSource ? 'Repositorio' : 'Ubicación de la bóveda'}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-900 dark:text-zinc-100">
                  {activePlatform.dataDir}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {activePlatform.note}
              </p>

              <a
                href={activePlatform.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                {activePlatform.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          <div>
            <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Gratis y de código abierto
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Sin cuentas ni plan pago. Si te resulta útil, podés apoyar su desarrollo con un
              cafecito.
            </p>
          </div>
          <a
            href={CAFECITO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            <Coffee className="h-4 w-4 text-warning-700 dark:text-warning-400" aria-hidden="true" />
            Invitame un cafecito
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
