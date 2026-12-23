import { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { GITHUB_REPO_URL } from '../../data/gastarContent';

interface UserGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function UserGuideModal({ open, onClose }: UserGuideModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const getFocusable = () => {
      if (!dialogRef.current) return [] as HTMLElement[];
      return Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        e.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !dialogRef.current?.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialogRef.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      aria-describedby="guide-modal-description"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <h2
              id="guide-modal-title"
              className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50"
            >
              Guía de usuario de GASTAR
            </h2>
            <p
              id="guide-modal-description"
              className="text-xs text-zinc-500 dark:text-zinc-400"
            >
              Referencia oficial · Uso offline, cuentas, asientos y backups cifrados
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía de usuario"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-zinc-700 space-y-6 dark:text-zinc-300">
          <section>
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              1. Primer arranque y bóveda
            </h3>
            <p className="mt-2">
              Al abrir GASTAR por primera vez creás una contraseña maestra de al menos 8
              caracteres. Esa contraseña deriva la clave que cifra la base con{' '}
              <span className="font-mono text-xs">SQLCipher</span>. En disco solo se guardan la sal
              y los parámetros en <span className="font-mono text-xs">boveda.json</span>.
            </p>
            <p className="mt-2">
              La bóveda se bloquea sola tras <strong className="text-zinc-950 dark:text-zinc-100">5 minutos sin actividad</strong> o{' '}
              <strong className="text-zinc-950 dark:text-zinc-100">30 segundos en segundo plano</strong>; los backups suspenden el
              auto-bloqueo mientras corren. También podés bloquearla a mano con <strong>Bloquear</strong>.
            </p>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
              No existe recuperación de contraseña maestra. Guardala en tu gestor de contraseñas y
              exportá backups periódicos.
            </p>
          </section>

          <section>
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              2. Las seis pantallas
            </h3>
            <ul className="mt-2 space-y-1.5">
              <li>
                <strong className="text-zinc-950 dark:text-zinc-100">Resumen:</strong> flujo de caja
                (<span className="font-mono text-xs">Ingresos − Gastos</span>) y árbol desplegable
                de saldos separado por moneda.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-zinc-100">Estadísticas:</strong> flujo
                mensual en 6 o 12 meses, con el desglose colapsable de ingresos y gastos por cuenta
                (top 5) de cada mes.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-zinc-100">Libros:</strong> crear, editar,
                archivar, restaurar o eliminar libros independientes.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-zinc-100">Cuentas:</strong> árbol
                jerárquico bajo las 5 raíces protegidas (Activos, Pasivos, Patrimonio, Ingresos,
                Gastos).
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-zinc-100">Asientos:</strong> carga
                rápida origen → destino con vista previa de efecto sobre el saldo, filtros por
                cuenta, rango de fechas y texto, y ordenamiento.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-zinc-100">Datos:</strong> cambio de
                contraseña maestra por re-exportación verificada y exportación/importación de ZIP
                cifrado con AES-256-GCM, con vista previa antes de reemplazar los datos.
              </li>
            </ul>
          </section>

          <section>
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              3. Montos y fechas
            </h3>
            <p className="mt-2">
              El monto se interpreta según el formato de tu dispositivo: en{' '}
              <span className="font-mono text-xs">es-AR</span>,{' '}
              <span className="font-mono text-xs">1.234</span> son mil doscientos treinta y cuatro;
              en <span className="font-mono text-xs">en-US</span>, es 1,234. Debajo del campo la app
              muestra <span className="italic">“Se interpreta como …”</span> para que confirmes el
              valor. La fecha por defecto de un asiento también usa el calendario local, no UTC.
            </p>
          </section>

          <section>
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              4. Actualización desde 0.4.x o anterior
            </h3>
            <p className="mt-2">
              Desde <span className="font-mono text-xs">v0.4.1</span> instalás encima en escritorio
              y Android: la firma es estable y no hay cambios de esquema ni de contraseña. Si venís
              de <span className="font-mono text-xs">0.2.x</span> a{' '}
              <span className="font-mono text-xs">0.4.0</span> en Android, exportá un backup,
              desinstalá la app e instalá el APK nuevo.
            </p>
            <p className="mt-2">
              Un backup exportado por <span className="font-mono text-xs">0.5.0</span> o{' '}
              <span className="font-mono text-xs">0.6.0</span> autentica todo el manifiesto (AAD v2)
              y no se puede importar en <span className="font-mono text-xs">0.4.x</span>. Los backups
              viejos sí se importan en 0.6.0: actualizá ambos dispositivos antes de mover datos del
              nuevo al viejo.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:underline hover:underline-offset-4 dark:text-teal-400"
          >
            Ver documentación completa en GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
