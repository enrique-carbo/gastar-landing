interface GastarLogoProps {
  size?: number;
  className?: string;
}

export function GastarLogo({ size = 28, className = '' }: GastarLogoProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
    >
      <img
        src="/assets/brand/logo-light.png"
        alt="Logo de GASTAR"
        referrerPolicy="no-referrer"
        className="block h-full w-full scale-[1.24] object-contain dark:hidden"
      />
      <img
        src="/assets/brand/logo-dark.png"
        alt="Logo de GASTAR"
        referrerPolicy="no-referrer"
        className="hidden h-full w-full scale-[1.24] object-contain dark:block"
      />
    </span>
  );
}
