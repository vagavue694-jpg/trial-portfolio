import { PhoneCall, FileText, Rocket, RefreshCw, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

const stepIcons: Record<string, LucideIcon> = {
  discovery: PhoneCall,
  proposal: FileText,
  onboarding: Rocket,
  execution: RefreshCw,
};

const stepDelays = [0, 100, 200, 300] as const;

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <span className="text-stone-600 font-semibold tracking-widest text-sm uppercase block mb-4">
              {t.process.label}
            </span>
          </FadeIn>
          <FadeIn delay={100}>
            <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mb-6">
              {t.process.heading}
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg text-stone-600">
              {t.process.subtitle}
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div aria-hidden="true" className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[1px] bg-stone-200"></div>

          {t.process.steps.map((step, index) => {
            const Icon = stepIcons[step.id] ?? PhoneCall;
            return (
              <div key={step.id}>
                <FadeIn
                  delay={stepDelays[index] ?? 0}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-24 h-24 rounded-full bg-white border border-stone-100 shadow-sm flex items-center justify-center text-stone-800 mb-6 relative z-10 group-hover:-translate-y-2 transition-transform duration-300">
                    <span aria-hidden="true" className="absolute top-2 right-2 w-6 h-6 rounded-full bg-stone-900 text-white text-xs font-bold flex items-center justify-center border-2 border-white">
                      {index + 1}
                    </span>
                    <Icon size={32} aria-hidden="true" className="text-stone-500 group-hover:text-stone-900 transition-colors" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-stone-900 mb-3">
                    <span className="sr-only">{index + 1}. </span>
                    {step.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed text-sm">{step.description}</p>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
