import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import FlowerAnimation from './FlowerAnimation';
import { SIKKIM_MEDIA } from '../data/monasteries';

export default function Hero() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], ['0px', '40px']);

  const scrollToIntro = () => {
    const target = document.getElementById('introduction');
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[94vh] w-full overflow-hidden bg-charcoal flex items-center justify-center pt-20 pb-16"
    >
      {/* Background Photograph with Parallax */}
      <motion.div
        className="absolute inset-0"
        style={shouldReduceMotion ? {} : { y: bgY, scale: bgScale }}
      >
        <img
          src={SIKKIM_MEDIA.heroBackground.src}
          alt={SIKKIM_MEDIA.heroBackground.alt}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Editorial Dark Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal/85"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(114,47,61,0.18)_0%,rgba(41,38,36,0.52)_100%)]"
        aria-hidden="true"
      />

      {/* Atmospheric Himalayan Mist */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="hero-mist-layer-1 absolute -bottom-16 -left-1/4 h-72 w-[150%] rounded-[100%] blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(243,235,221,0.28) 0%, rgba(243,235,221,0.08) 55%, transparent 75%)',
          }}
        />
        <div
          className="hero-mist-layer-2 absolute top-1/4 -right-1/4 h-80 w-[140%] rounded-[100%] blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(252,249,243,0.18) 0%, rgba(232,199,197,0.06) 50%, transparent 75%)',
          }}
        />
      </div>

      {/* Delicate Falling Flower Petals */}
      <FlowerAnimation density="hero" />

      {/* Center Hero Content */}
      <motion.div
        style={shouldReduceMotion ? {} : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 editorial-container text-center text-cream max-w-4xl"
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold mb-6"
        >
          <span className="h-px w-8 bg-gold/75" aria-hidden="true" />
          <span>Sikkim · Eastern Himalayas</span>
          <span className="h-px w-8 bg-gold/75" aria-hidden="true" />
        </motion.div>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl sm:text-7xl lg:text-[5.75rem] font-semibold tracking-[0.14em] leading-none text-cream drop-shadow-[0_6px_30px_rgba(0,0,0,0.35)]"
        >
          MONASTRA
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-serif italic text-2xl sm:text-3xl text-gold/95 tracking-wide"
        >
          Where heritage lives on.
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-ivory/90 font-light"
        >
          Discover the stories, architecture, and cultural treasures of Sikkim&apos;s monasteries.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.74, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={scrollToIntro}
            className="btn-outline-light w-full sm:w-auto"
          >
            <span>Explore Heritage</span>
          </button>

          <Link to="/explore" className="btn-primary w-full sm:w-auto">
            <span>Discover Monasteries</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={scrollToIntro}
        aria-label="Scroll to introduction"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory/75 hover:text-gold transition-colors cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.span
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-gold" />
        </motion.span>
      </motion.button>
    </section>
  );
}
