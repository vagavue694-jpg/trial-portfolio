import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const spotlightParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 20 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden"
    >
      <motion.div 
        aria-hidden="true"
        className="absolute inset-x-0 -top-[20%] w-full h-[140%] z-0 bg-cover bg-center md:bg-right will-change-transform"
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.07, 1], x: ['0%', '-1.5%', '0%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{ 
          backgroundImage: `url('${import.meta.env.BASE_URL}asset/hero%20photo.jpeg')`,
          y
        }}
      ></motion.div>
      {/* Light overlay for text legibility, fading out to the right */}
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-stone-50/90 md:bg-gradient-to-r md:from-stone-50 md:via-stone-50/90 md:to-[rgba(250,250,249,0.3)] backdrop-blur-[2px] md:backdrop-blur-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-200/50 border border-stone-200 text-sm font-medium text-stone-700 mb-8">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
            {t.hero.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl/tight font-serif text-stone-900 mb-6">
            {t.hero.titleLine1} <br className="hidden md:block" />
            <span className="text-stone-600 italic">{t.hero.titleHighlight}</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-700 mb-10 max-w-xl leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-stone-900 rounded-full hover:bg-stone-800 transition-all hover:gap-3"
            >
              {t.hero.exploreServices} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-stone-900 bg-transparent rounded-full hover:bg-stone-200/50 transition-colors"
            >
              {t.hero.letsTalk}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          style={shouldReduceMotion ? undefined : { y: spotlightParallaxY }}
          className="relative lg:ml-auto w-full max-w-md mx-auto [perspective:1000px]"
        >
          {/* Subtle animated backing frame */}
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: [-3, 2.5, -3], scale: [1, 1.02, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-3 rounded-[2rem] bg-stone-200/75 border border-stone-300/60 -z-10"
          />

          {/* Floating Hero image spotlight with subtle 3D mouse tilt */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
            className="group relative rounded-3xl overflow-hidden aspect-[4/5] w-full shadow-2xl shadow-stone-300/60 hover:shadow-stone-400/50 transition-shadow duration-500 will-change-transform"
          >
            <motion.img
              src={`${import.meta.env.BASE_URL}asset/hero%20photo.jpeg`}
              alt={t.hero.imageAlt}
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="object-cover w-full h-full will-change-transform"
            />
            {/* Ambient diagonal light sheen */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            )}
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply group-hover:bg-stone-900/5 transition-colors duration-500"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
