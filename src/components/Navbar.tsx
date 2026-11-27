import { motion } from 'motion/react';
import { Globe, Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { useLanguage, type Language } from '../context/LanguageContext';
import ScrollProgress from './ScrollProgress';

function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  const options: { code: Language; label: string; fullName: string }[] = [
    { code: 'en', label: 'EN', fullName: 'English' },
    { code: 'es', label: 'ES', fullName: 'Español' },
  ];

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguageLabel}
      className="inline-flex items-center gap-1 p-1 rounded-full bg-stone-200/75 border border-stone-300/60"
    >
      <Globe size={14} className="text-stone-600 ml-2 mr-0.5 hidden sm:block" aria-hidden="true" />
      {options.map((option) => {
        const isActive = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-label={option.fullName}
            onClick={() => setLanguage(option.code)}
            aria-pressed={isActive}
            className={`px-2.5 py-1 text-xs font-semibold tracking-wide rounded-full transition-all cursor-pointer ${
              isActive
                ? 'bg-stone-900 text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const frame = window.requestAnimationFrame(() => {
      const firstLink = mobileMenuRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])');
      firstLink?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key !== 'Tab') return;

      const drawerFocusables = Array.from(
        mobileMenuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []
      );
      const focusable = [menuButtonRef.current, ...drawerFocusables].filter(
        (el): el is HTMLElement => Boolean(el)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || !focusable.includes(active as HTMLElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !focusable.includes(active as HTMLElement)) {
        e.preventDefault();
        first.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const scrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.tools, href: '#tools' },
    { name: t.nav.portfolio, href: '#portfolio' },
    { name: t.nav.process, href: '#process' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-stone-50/85 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={scrollToTop}
          aria-label="Liuqing VA — Back to top"
          className="text-xl font-serif font-medium tracking-tight shrink-0"
        >
          Liuqing<span className="text-stone-600">_VA</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <a
            href="https://calendly.com/catherine-cabangunayva/client-discovery-call"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-stone-900 rounded-full hover:bg-stone-800 transition-colors whitespace-nowrap"
          >
            {t.nav.bookCall}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 -mr-2 text-stone-700 hover:text-stone-900 rounded-lg cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div
          ref={mobileMenuRef}
          id="mobile-navigation-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-stone-50 border-b border-stone-200 px-6 py-6 flex flex-col gap-4 md:hidden shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-stone-800 hover:text-stone-600"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <a
            href="https://calendly.com/catherine-cabangunayva/client-discovery-call"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 mt-2 text-sm font-medium text-white bg-stone-900 rounded-full hover:bg-stone-800 transition-colors"
          >
            {t.nav.bookCall}
          </a>
        </motion.div>
      )}

      <ScrollProgress isScrolled={isScrolled} />
    </header>
  );
}
