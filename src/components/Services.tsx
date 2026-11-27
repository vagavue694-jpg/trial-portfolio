import { DraftingCompass, Share2, Briefcase, MessageCircle, CheckCircle2, ChevronDown, Target, Calculator, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

const serviceIcons: Record<string, LucideIcon> = {
  drafting: DraftingCompass,
  bookkeeping: Calculator,
  social: Share2,
  admin: Briefcase,
  leads: Target,
  customer: MessageCircle,
};

export default function Services() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mb-6">
              {t.services.heading}
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-lg text-stone-600">
              {t.services.subtitle}
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {t.services.items.map((service, index) => {
            const isExpanded = expandedIndex === index;
            const Icon = serviceIcons[service.id] ?? Briefcase;
            const buttonId = `service-btn-${service.id}`;
            const panelId = `service-panel-${service.id}`;

            return (
              <div key={service.id} className="h-full">
                <FadeIn
                  delay={index % 2 === 0 ? 0 : 150}
                  className="h-full"
                >
                  <div className="group p-8 md:p-10 rounded-3xl bg-stone-50 border border-stone-100 hover:bg-white hover:border-stone-300/80 hover:-translate-y-1.5 hover:scale-[1.015] hover:shadow-2xl hover:shadow-stone-300/40 transition-all duration-300 ease-out motion-reduce:hover:transform-none flex flex-col h-full">
                    <div className="flex items-start gap-5 mb-6">
                      <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-stone-800 shadow-sm group-hover:scale-110 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                        <Icon size={28} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif text-stone-900 mb-2">{service.title}</h3>
                        <p className="text-stone-600 leading-relaxed text-sm md:text-base">{service.description}</p>
                      </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-stone-200/60">
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => toggleExpand(index)}
                        className="flex items-center gap-2 text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors cursor-pointer"
                      >
                        {isExpanded ? t.services.showLess : t.services.learnMore}
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`transition-transform duration-300 motion-reduce:transition-none ${
                            isExpanded ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                      </button>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        aria-hidden={!isExpanded}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pt-6">
                            <div className="mb-6 p-4 bg-stone-100 rounded-xl border border-stone-200">
                              <h4 className="text-xs font-bold text-stone-900 tracking-wider uppercase mb-1">{t.services.keyBenefit}</h4>
                              <p className="text-sm text-stone-700 leading-relaxed">{service.benefit}</p>
                            </div>

                            <h4 className="text-sm font-semibold text-stone-900 mb-4 tracking-wide uppercase">{t.services.primaryTasks}</h4>
                            <ul className="space-y-3">
                              {service.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-sm text-stone-600">
                                  <CheckCircle2 size={18} aria-hidden="true" className="text-stone-500 mt-0.5 flex-shrink-0 group-hover:text-stone-900 transition-colors" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
