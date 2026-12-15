import { ShieldCheck, KeyRound, HardDriveDownload, LockKeyhole, Info } from 'lucide-react';
import { KNOWN_LIMITS, SECURITY_SPECS } from '../../data/gastarContent';
import { SectionWrapper } from '../ui/SectionWrapper';

const SPEC_ICONS: Record<string, typeof ShieldCheck> = {
  sqlcipher: ShieldCheck,
  lock: LockKeyhole,
  rekey: KeyRound,
  backups: HardDriveDownload,
};

export function SecurityVaultSection() {
  return (
    <SectionWrapper id="boveda">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          Privacidad por arquitectura
        </p>
        <h2
          className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
          style={{ textWrap: 'balance' }}
        >
          Tus datos no viajan porque no hay adónde enviarlos.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Sin servidor ni cuentas de usuario. La clave vive únicamente en tu cabeza y en memoria
          mientras la bóveda está abierta.
        </p>
      </div>

      {/* Asymmetric Bento Grid: 3-col grid with col-span-2 + col-span-1 hierarchy */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {SECURITY_SPECS.map((spec) => {
          const Icon = SPEC_ICONS[spec.id] ?? ShieldCheck;
          return (
            <article
              key={spec.id}
              className={`flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900 ${
                spec.wide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {spec.index}
                  </span>
                  <Icon className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {spec.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {spec.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {spec.detail}
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {spec.artifact}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Honest Known Limits Block (no thick left border) */}
      <div className="mt-8 rounded-xl border border-zinc-200 bg-zinc-100/70 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
              <Info className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold">
                Límites conocidos, sin letra chica
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              GASTAR elige ser simple y verificable antes que prometer funciones que requieran
              servidores o complejidad contable innecesaria.
            </p>
          </div>

          <ul className="grid flex-1 gap-3 sm:grid-cols-2">
            {KNOWN_LIMITS.map((limit) => (
              <li
                key={limit}
                className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
              >
                <span aria-hidden="true" className="mr-2 font-mono text-zinc-500 dark:text-zinc-400">
                  —
                </span>
                {limit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
