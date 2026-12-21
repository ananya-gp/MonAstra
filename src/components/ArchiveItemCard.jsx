import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Expand, FileText, MapPin, ShieldCheck } from 'lucide-react';

export default function ArchiveItemCard({ item, category, index = 0, onInspect }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: shouldReduceMotion ? 0 : Math.min((index % 3) * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="monastra-card group flex flex-col overflow-hidden"
    >
      {/* Image / Document Frame */}
      <button
        type="button"
        onClick={() => onInspect(item)}
        aria-label={`Inspect archive item: ${item.title}`}
        className="relative aspect-[16/11] w-full overflow-hidden bg-ivory text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-burgundy"
      >
        {!imageLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-r from-ivory via-cream to-ivory"
          />
        )}
        <img
          src={item.media.src}
          alt={item.media.alt}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-charcoal/20 opacity-80 group-hover:opacity-65 transition-opacity" />

        {/* Category Badge */}
        {category && (
          <span
            className={`absolute top-3.5 left-3.5 inline-flex items-center rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.14em] font-medium backdrop-blur-sm ${category.badgeClass}`}
          >
            {category.name}
          </span>
        )}

        {/* Demonstration / Study Label if applicable */}
        {item.sourceReference?.isDemoSample && (
          <span className="absolute top-3.5 right-3.5 rounded-full border border-gold/70 bg-charcoal/80 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-gold">
            Representative Study
          </span>
        )}

        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-charcoal/80 backdrop-blur-sm border border-gold/45 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-ivory group-hover:bg-burgundy transition-colors">
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Monastery & Date */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {item.monasterySlug ? (
            <Link
              to={`/explore/${item.monasterySlug}`}
              className="inline-flex items-center gap-1.5 font-medium text-burgundy hover:underline"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-deep shrink-0" aria-hidden="true" />
              <span>{item.monasteryName}</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-charcoal-soft">
              <MapPin className="h-3.5 w-3.5 text-gold-deep shrink-0" aria-hidden="true" />
              <span>{item.monasteryName}</span>
            </span>
          )}

          {item.dateLabel && (
            <span className="inline-flex items-center gap-1 text-[11px] text-charcoal-soft">
              <Calendar className="h-3 w-3 text-gold-deep" aria-hidden="true" />
              <span>{item.dateLabel}</span>
            </span>
          )}
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-charcoal group-hover:text-burgundy transition-colors">
          <button
            type="button"
            onClick={() => onInspect(item)}
            className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
          >
            {item.title}
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft flex-1">
          {item.description}
        </p>

        {/* Museum Metadata Footer */}
        <dl className="mt-5 pt-4 border-t border-gold/30 space-y-2 text-[11px] text-charcoal-soft">
          <div className="flex items-start gap-2">
            <FileText className="h-3.5 w-3.5 text-burgundy/80 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <dt className="sr-only">Source Reference</dt>
              <dd className="text-charcoal font-medium">{item.sourceReference?.label}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-deep shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <dt className="sr-only">Attribution and Usage Rights</dt>
              <dd>
                Attribution: <span className="text-charcoal">{item.media.attribution}</span> ·{' '}
                {item.media.license}
              </dd>
              <dd className="text-charcoal-soft/80 mt-0.5">{item.media.usageRights}</dd>
            </div>
          </div>
        </dl>
      </div>
    </motion.article>
  );
}
