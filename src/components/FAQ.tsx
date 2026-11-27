import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

const faqDelays = [0, 100, 150, 200, 300] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-stone-200/60 border-y border-stone-300/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <FadeIn>
              <span className="text-stone-700 font-semibold tracking-widest text-sm uppercase block mb-4">
                {t.faq.label}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mb-5">
                {t.faq.heading}
              </h2>
              <p className="text-base md:text-lg text-stone-700 leading-relaxed mb-8">
                {t.faq.subtitle}
              </p>
              <a
                href="https://calendly.com/catherine-cabangunayva/client-discovery-call"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-stone-600 transition-colors"
              >
                <span>{t.faq.cta}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </FadeIn>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {t.faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-btn-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id}>
                  <FadeIn delay={faqDelays[index] ?? 0}>
                    <div
                      className={`rounded-2xl border transition-colors duration-300 ${
                        isOpen
                          ? 'bg-white border-stone-300 shadow-sm'
                          : 'bg-white/80 border-stone-300/70 hover:bg-white hover:border-stone-300'
                      }`}
                    >
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(index)}
                          className="w-full px-6 py-5 md:px-7 md:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="text-lg md:text-xl font-serif text-stone-900">
                            {item.question}
                          </span>
                          <ChevronDown
                            size={20}
                            aria-hidden="true"
                            className={`text-stone-600 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                              isOpen ? 'rotate-180 text-stone-900' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-6 pb-6 md:px-7 md:pb-7 text-stone-600 leading-relaxed text-sm md:text-base">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
