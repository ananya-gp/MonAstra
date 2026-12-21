import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Expand, History } from 'lucide-react';
import ImmersiveLightbox from './ImmersiveLightbox';

const CERTAINTY_BADGES = {
  Verified: 'border-sage/70 bg-sage/20 text-charcoal',
  'Traditional / Approximate': 'border-gold-deep/55 bg-gold/20 text-charcoal',
  'Legend / Oral Tradition': 'border-blush/80 bg-blush/30 text-charcoal',
};

export default function CulturalTimeline({ events = [], monasteryName, monasterySlug }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const imageEvents = useMemo(
    () =>
      events
        .filter((e) => e.image)
        .map((e) => ({
          eventId: e.id,
          title: `${monasteryName}: ${e.title}`,
          description: e.description,
          imageSrc: e.image.src,
          imageAlt: e.image.alt,
          categoryLabel: `Timeline · ${e.category}`,
          monasteryName,
          monasterySlug,
          dateLabel: `${e.period} (${e.certainty})`,
          sourceLabel: e.sourceReference,
          attribution: e.image.credit,
          license: e.image.license,
        })),
    [events, monasteryName, monasterySlug]
  );

  if (!events.length) return null;

  const openEventImage = (eventId) => {
    const idx = imageEvents.findIndex((item) => item.eventId === eventId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <section id="cultural-timeline" className="py-16 sm:py-24 bg-ivory/65 border-b border-gold/30">
      <div className="editorial-container">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-burgundy font-medium mb-3">
            <History className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            <span>Chronological Record</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal">
            Cultural &amp; Historical Timeline
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-soft leading-relaxed">
            Documented milestones in the founding, architecture, and preservation of {monasteryName}.
            Oral traditions and approximate dates are labelled transparently.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Gold Spine */}
          <div
            className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-gold via-gold/75 to-gold/25"
            aria-hidden="true"
          />

          <ol className="space-y-8 sm:space-y-10">
            {events.map((event, idx) => {
              const certaintyClass =
                CERTAINTY_BADGES[event.certainty] || 'border-gold/50 bg-cream text-charcoal';

              return (
                <motion.li
                  key={event.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.08, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Antique Gold Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 sm:-left-10 top-6 flex h-6 w-6 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-gold bg-cream shadow-sm"
                  >
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-burgundy" />
                  </span>

                  <div className="rounded-2xl border border-gold/40 bg-cream p-6 sm:p-7 shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className={event.image ? 'lg:col-span-8' : 'lg:col-span-12'}>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                        <span className="font-serif text-lg sm:text-xl font-semibold text-burgundy">
                          {event.period}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-gold-deep" aria-hidden="true" />
                        <span className="rounded-full border border-gold/45 bg-ivory px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-charcoal-soft font-medium">
                          {event.category}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] font-medium ${certaintyClass}`}
                        >
                          {event.certainty}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-charcoal leading-snug">
                        {event.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal-soft">
                        {event.description}
                      </p>

                      <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-charcoal-soft/85">
                        <BookOpen className="h-3.5 w-3.5 text-gold-deep shrink-0" aria-hidden="true" />
                        <span>Source: {event.sourceReference}</span>
                      </p>
                    </div>

                    {event.image && (
                      <div className="lg:col-span-4">
                        <button
                          type="button"
                          onClick={() => openEventImage(event.id)}
                          aria-label={`View larger image for ${event.title}`}
                          className="group relative block w-full aspect-[4/3] overflow-hidden rounded-xl border border-gold/35 bg-ivory cursor-pointer focus-visible:outline-2 focus-visible:outline-burgundy"
                        >
                          <img
                            src={event.image.src}
                            alt={event.image.alt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/75 text-cream group-hover:bg-burgundy transition-colors">
                            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </button>
                        <p className="mt-1.5 text-[11px] text-charcoal-soft/75">
                          Photo: {event.image.credit} ({event.image.license})
                        </p>
                      </div>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>

      <ImmersiveLightbox
        items={imageEvents}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
