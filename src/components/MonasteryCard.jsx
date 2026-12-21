import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

export default function MonasteryCard({
  monastery,
  index = 0,
  ctaLabel = 'Discover More',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.68,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.1, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`monastra-card group relative flex flex-col overflow-hidden ${className}`}
    >
      {/* Top Antique Gold Accent Bar */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-gold/30 via-gold to-gold/30 opacity-75 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Image Container */}
      <Link
        to={`/explore/${monastery.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-ivory"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={monastery.heroImage}
          alt={monastery.gallery?.[0]?.alt || monastery.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-70 group-hover:opacity-55 transition-opacity duration-500" />

        {/* Subtle Floating Lineage Pill */}
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-charcoal/70 backdrop-blur-sm px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-ivory">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          {monastery.lineage}
        </span>

        {/* Founded Year Tag */}
        <span className="absolute bottom-3.5 right-4 text-[11px] tracking-[0.14em] uppercase text-ivory/90 font-medium drop-shadow">
          {monastery.founded.split('(')[0].trim()}
        </span>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-burgundy/85 font-medium">
          <MapPin className="h-3.5 w-3.5 text-gold-deep shrink-0" aria-hidden="true" />
          <span>{monastery.location}</span>
        </div>

        <h3 className="mt-2.5 font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug text-charcoal transition-transform duration-300 group-hover:translate-x-1">
          <Link
            to={`/explore/${monastery.slug}`}
            className="hover:text-burgundy transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4 rounded-sm"
          >
            {monastery.name}
          </Link>
        </h3>

        <p className="mt-1 font-serif italic text-sm text-charcoal-soft/90">
          {monastery.tibetanName}
        </p>

        <p className="mt-3.5 text-sm leading-relaxed text-charcoal-soft line-clamp-3 flex-1">
          {monastery.shortDescription}
        </p>

        {/* Gold Hairline Divider + Action */}
        <div className="mt-6 pt-4 border-t border-gold/30 flex items-center justify-between gap-4">
          <Link
            to={`/explore/${monastery.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy group-hover:text-burgundy-dark transition-all"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>

          <span className="h-2 w-2 rotate-45 border border-gold-deep/60 group-hover:bg-gold transition-colors duration-300" aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
}
