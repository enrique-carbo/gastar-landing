import { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, RECOMMENDED_ROUTINE } from '../../data/gastarContent';
import { SectionWrapper } from '../ui/SectionWrapper';

interface GuideAndFaqSectionProps {
  onOpenGuide: () => void;
}

export function GuideAndFaqSection({ onOpenGuide }: GuideAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <SectionWrapper id="preguntas">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: Recommended 6-step routine */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Rutina recomendada
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
            style={{ textWrap: 'balance' }}
          >
            Seis pasos para empezar hoy en orden.
          </h2>

          <ol className="mt-8 space-y-5">
            {RECOMMENDED_ROUTINE.map((item) => (
              <li key={item.step} className="flex gap-4">
                <span className="mt-0.5 font-mono text-xs font-semibold text-teal-700 shrink-0 dark:text-teal-400">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={onOpenGuide}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            <BookOpen className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            Abrir guía completa de usuario
          </button>
        </div>

        {/* Right: Real FAQ Accordion */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Preguntas frecuentes
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
            style={{ textWrap: 'balance' }}
          >
            Respuestas claras sobre el uso diario.
          </h2>

          <div className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${item.id}`}
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                    >
                      <span className="font-display text-sm font-semibold text-zinc-950 sm:text-base dark:text-zinc-100">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-teal-700 dark:text-teal-400' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    hidden={!isOpen}
                    className="px-5 pb-5 text-sm leading-relaxed text-zinc-600 animate-fade-up dark:text-zinc-400"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
