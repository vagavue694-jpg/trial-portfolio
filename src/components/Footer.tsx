import { Calendar, Linkedin, Mail } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-900 border-t border-stone-800 py-12 md:py-16 text-stone-400">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <a
            href="#top"
            onClick={scrollToTop}
            aria-label="Liuqing VA — Back to top"
            className="text-2xl font-serif text-white tracking-tight mb-2 focus-visible:outline-white rounded"
          >
            Liuqing<span className="text-stone-400">_VA</span>
          </a>
          <p className="text-sm text-stone-300">{t.footer.tagline}</p>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href="https://www.linkedin.com/in/liuqing-va-virtualassistant-adminsupportleadgenerationsmmbookkeepingecommerceproductlister/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white transition-colors p-2 rounded-full hover:bg-stone-800 focus-visible:outline-white"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} aria-hidden="true" />
          </a>
          <a
            href="mailto:catherine.cabangunayva@gmail.com"
            className="hover:text-white transition-colors p-2 rounded-full hover:bg-stone-800 focus-visible:outline-white"
            aria-label="Email Catherine"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
          <a
            href="https://calendly.com/catherine-cabangunayva/client-discovery-call"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors p-2 rounded-full hover:bg-stone-800 focus-visible:outline-white"
            aria-label={t.nav.bookCall}
          >
            <Calendar size={20} aria-hidden="true" />
          </a>
        </div>

      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-300">
        <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
        <p className="text-stone-400">{t.footer.location}</p>
      </div>
    </footer>
  );
}
