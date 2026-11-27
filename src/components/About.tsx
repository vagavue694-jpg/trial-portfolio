import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 relative overflow-hidden text-stone-100 group">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={`${import.meta.env.BASE_URL}fallback-image.jpg`}
        className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-1000 ease-out group-hover:scale-105"
      >
        {/* Make sure to upload your video as "background-video.mp4" into the "public" folder */}
        <source src={`${import.meta.env.BASE_URL}background-video.mp4`} type="video/mp4" />
        <img 
          src={`${import.meta.env.BASE_URL}fallback-image.jpg`} 
          alt="About section background fallback" 
          className="w-full h-full object-cover"
        />
      </video>
      <div className="absolute inset-0 bg-stone-950/85 z-0"></div> {/* Dark Overlay */}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image Column */}
          <FadeIn direction="right" className="relative">
            {/* Decorative background for the image */}
            <div className="absolute -inset-4 bg-stone-800 rounded-[2.5rem] -z-10 transform -rotate-3"></div>
            <div className="aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden bg-stone-900 border border-stone-800">
              <img 
                src={`${import.meta.env.BASE_URL}asset/about%20photo.jpeg`} 
                alt={t.about.imageAlt} 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </FadeIn>

          {/* Text Column */}
          <FadeIn direction="left" delay={150} className="md:pl-10 mt-10 md:mt-0">
            <span className="text-stone-400 font-semibold tracking-widest text-sm uppercase block mb-4">
              {t.about.label}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
              {t.about.heading}
            </h2>
            <div className="space-y-5 text-base md:text-lg text-stone-300 leading-relaxed mb-8">
              <p>{t.about.intro}</p>

              <ul className="space-y-3.5 py-1">
                {t.about.pillars.map((pillar) => (
                  <li
                    key={pillar.title}
                    className="flex items-start gap-3 text-base text-stone-300"
                  >
                    <CheckCircle2
                      size={19}
                      className="text-amber-300/90 mt-1 shrink-0"
                    />
                    <span>
                      <strong className="text-white font-semibold">{pillar.title}</strong>{' '}
                      {pillar.description}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-white font-medium pt-1">
                {t.about.closing}
              </p>

              <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-200/95 bg-amber-400/10 border border-amber-300/20 rounded-full px-4 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" />
                {t.about.socialProof}
              </p>
            </div>
            
            <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-5 md:p-6 backdrop-blur-sm shadow-xl shadow-black/20 max-w-lg">
              <a 
                href="https://calendly.com/catherine-cabangunayva/client-discovery-call"
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white text-stone-950 rounded-full font-semibold shadow-lg shadow-white/10 hover:bg-amber-50 hover:shadow-white/20 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Calendar size={18} className="text-stone-700 shrink-0" />
                <span>{t.about.bookCall}</span>
                <ArrowRight size={18} className="transition-transform duration-300 group-hover/cta:translate-x-1 shrink-0" />
              </a>
              <p className="mt-4 pl-3.5 border-l-2 border-amber-300/70 text-sm text-stone-200 leading-relaxed">
                {t.about.softCtaNote}
              </p>
            </div>
            
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
