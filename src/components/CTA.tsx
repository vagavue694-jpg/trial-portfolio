import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-stone-900 text-white text-center relative overflow-hidden">
      {/* Background decoration */}
      <div aria-hidden="true" className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-stone-500/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
            {t.cta.heading}
          </h2>
        </FadeIn>
        <FadeIn delay={100}>
          <p className="text-lg md:text-xl text-stone-300 mb-10 max-w-2xl mx-auto">
            {t.cta.subtitle}
          </p>
        </FadeIn>
        <FadeIn delay={200}>
          <a
            href="https://calendly.com/catherine-cabangunayva/client-discovery-call"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-5 text-lg font-semibold text-stone-900 bg-white rounded-full hover:bg-stone-200 transition-all hover:pr-6 hover:pl-10 focus-visible:outline-amber-300"
          >
            {t.cta.button} <ArrowRight size={20} aria-hidden="true" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
