import type { ReactNode } from 'react';

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  withTopDivider?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className = '',
  withTopDivider = true,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 ${
        withTopDivider ? 'border-t border-zinc-200 dark:border-zinc-800/80' : ''
      } py-20 sm:py-24 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
