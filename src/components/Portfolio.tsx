import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

const workAssets: Record<string, { image: string; link?: string; ctaType?: 'showcase' | 'works' | 'sample' }> = {
  engineering: {
    image: 'public/asset/Local Engineering Services Support photo.jpg',
    link: 'https://buymeacoffee.com/axisvisualph',
    ctaType: 'showcase',
  },
  'customer-success': {
    image: 'public/assets/aistudio/Bookkeeping___amdin_support_373a5ff9.jpg',
    link: 'https://www.canva.com/design/DAHHb4HlB2I/Xu_TxRJkPVrglc3qCp1-bw/edit',
    ctaType: 'works',
  },
  podcast: {
    image: 'public/assets/aistudio/Social_Media_management_04442703.jpg',
    link: 'https://canva.link/947jwn2a2ii56iy',
    ctaType: 'sample',
  },
};

const cardDelays = [0, 100, 200] as const;

const getImageUrl = (imagePath: string) => {
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  let cleanPath = imagePath;
  if (cleanPath.startsWith('public/')) {
    cleanPath = cleanPath.substring(7);
  } else if (cleanPath.startsWith('/')) {
    cleanPath = cleanPath.substring(1);
  }
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

export default function Portfolio() {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="py-24 bg-stone-50 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mb-6">
                {t.portfolio.heading}
              </h2>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="text-lg text-stone-600">
                {t.portfolio.subtitle}
              </p>
            </FadeIn>
          </div>
          <FadeIn direction="right" delay={150}>
            <a 
              href="https://canva.link/947jwn2a2ii56iy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-900 font-semibold border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors inline-block whitespace-nowrap"
            >
              {t.portfolio.seeMore}
            </a>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.portfolio.items.map((work, index) => {
            const assets = workAssets[work.id];
            const isLink = !!assets?.link;
            const CardComponent = isLink ? 'a' : 'div';
            const extraProps = isLink ? {
              href: assets.link,
              target: '_blank',
              rel: 'noopener noreferrer'
            } : {};

            return (
              <div key={work.id} className="h-full">
                <FadeIn
                  delay={cardDelays[index] ?? 0}
                  className="h-full"
                >
                  <CardComponent
                  {...extraProps}
                  className={`group ${isLink ? 'cursor-pointer' : ''} flex flex-col h-full bg-white p-5 lg:p-6 rounded-3xl border border-stone-200/70 shadow-sm hover:border-stone-300 hover:-translate-y-1.5 hover:scale-[1.015] hover:shadow-2xl hover:shadow-stone-300/45 transition-all duration-300 ease-out motion-reduce:hover:transform-none`}
                >
                  <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video bg-stone-200">
                    <img 
                      src={getImageUrl(assets?.image ?? '')} 
                      alt={`${work.title} — ${work.category}`} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/15 transition-colors duration-300"></div>
                    {isLink && (
                      <div aria-hidden="true" className="absolute top-4 right-4 bg-white text-stone-900 p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                        <ArrowUpRight size={20} />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col flex-grow">
                    <span className="text-xs lg:text-sm font-semibold text-stone-600 uppercase tracking-wider mb-2">
                      {work.category}
                    </span>
                    <h3 className="text-xl lg:text-2xl font-serif text-stone-900 mb-3 group-hover:text-stone-600 transition-colors flex items-start justify-between gap-2">
                      <span>{work.title}</span>
                      {isLink && <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 mt-1 text-stone-500 group-hover:text-stone-700 transition-colors" />}
                    </h3>
                    <p className="text-stone-600 mb-4 flex-grow text-sm leading-relaxed">
                      {work.description}
                    </p>
                    {isLink && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 group-hover:text-stone-600 mt-auto pt-4 border-t border-stone-100">
                        {assets?.ctaType === 'showcase'
                          ? t.portfolio.viewShowcase
                          : assets?.ctaType === 'sample'
                            ? t.portfolio.seeMySample
                            : t.portfolio.seeMyWorks}
                      </span>
                    )}
                  </div>
                  </CardComponent>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
