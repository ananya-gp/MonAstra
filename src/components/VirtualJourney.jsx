import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Compass, Expand, Info, MapPin } from 'lucide-react';
import ImmersiveLightbox from './ImmersiveLightbox';

export default function VirtualJourney({ journey }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const stops = useMemo(() => journey?.stops || [], [journey]);
  const activeStop = stops[stepIndex] || null;

  const lightboxItems = useMemo(
    () =>
      stops.map((stop) => ({
        title: `${journey.monasteryName} — ${stop.title}`,
        description: stop.description,
        imageSrc: stop.image.src,
        imageAlt: stop.image.alt,
        categoryLabel: `Virtual Heritage Journey · ${stop.stageLabel}`,
        monasteryName: journey.monasteryName,
        monasterySlug: journey.monasterySlug,
        dateLabel: stop.locationContext,
        sourceLabel: `${stop.mediaFormat} (Curated documentary walkthrough)`,
        attribution: stop.image.credit,
        license: stop.image.license,
        sourceTitle: stop.image.sourceTitle,
      })),
    [stops, journey]
  );

  if (!journey || !stops.length || !activeStop) return null;

  const progressPercent = ((stepIndex + 1) / stops.length) * 100;

  const goPrev = () => setStepIndex((prev) => (prev - 1 + stops.length) % stops.length);
  const goNext = () => setStepIndex((prev) => (prev + 1) % stops.length);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      goNext();
    } else if (event.key === 'ArrowLeft') {
      goPrev();
    }
  };

  return (
    <section
      id="virtual-journey"
      onKeyDown={handleKeyDown}
      className="bg-charcoal text-ivory py-16 sm:py-24 border-y border-gold/25 relative overflow-hidden"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-gold font-medium mb-3">
              <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Virtual Heritage Journey</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08] text-cream">
              Guided Visual Walkthrough
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
              {journey.subtitle}
            </p>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-xl border border-gold/30 bg-ivory/5 px-4 py-3 text-xs text-ivory/80 max-w-sm">
            <Info className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
            <span>{journey.experienceNote}</span>
          </div>
        </div>

        {/* Stage Selector Pills */}
        <div
          className="flex flex-wrap items-center gap-2 mb-6"
          role="tablist"
          aria-label="Virtual journey stops"
        >
          {stops.map((stop, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={stop.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStepIndex(idx)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] transition-all cursor-pointer ${
                  active
                    ? 'bg-gold text-charcoal shadow-sm'
                    : 'border border-gold/30 bg-ivory/5 text-ivory/80 hover:border-gold/70 hover:text-gold'
                }`}
              >
                <span className="font-mono mr-1.5 opacity-75">0{idx + 1}</span>
                {stop.stageLabel}
              </button>
            );
          })}
        </div>

        {/* Main Full-Width Editorial Viewer */}
        <div className="overflow-hidden rounded-2xl border border-gold/35 bg-[#1F1D1B] shadow-2xl">
          {/* Progress Line */}
          <div className="h-1 w-full bg-ivory/10" aria-hidden="true">
            <motion.div
              className="h-full bg-gradient-to-r from-burgundy via-gold to-gold"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Stage */}
            <div className="lg:col-span-8 relative aspect-[16/10] bg-charcoal overflow-hidden">
              <motion.img
                key={activeStop.image.src}
                src={activeStop.image.src}
                alt={activeStop.image.alt}
                initial={shouldReduceMotion ? false : { opacity: 0.2, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/25"
                aria-hidden="true"
              />

              <span className="absolute top-4 left-4 rounded-full border border-gold/45 bg-charcoal/80 backdrop-blur-sm px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] text-gold">
                {activeStop.mediaFormat}
              </span>

              <button
                type="button"
                onClick={() => setLightboxIndex(stepIndex)}
                aria-label={`Open full-screen view of ${activeStop.title}`}
                className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-charcoal/80 backdrop-blur-sm px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] text-cream hover:bg-burgundy transition-colors cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Screen</span>
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ivory/85">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {activeStop.locationContext}
                </span>
                <span className="text-[11px] text-ivory/75">
                  Photo: {activeStop.image.credit} ({activeStop.image.license})
                </span>
              </div>
            </div>

            {/* Narrative Panel */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-gold/25">
              <div>
                <div className="flex items-center justify-between text-xs text-gold uppercase tracking-[0.2em]">
                  <span>{activeStop.stageLabel}</span>
                  <span className="font-mono">
                    Stop {String(stepIndex + 1).padStart(2, '0')} / {String(stops.length).padStart(2, '0')}
                  </span>
                </div>

                <motion.div
                  key={activeStop.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-cream">
                    {activeStop.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-ivory/80">
                    {activeStop.description}
                  </p>
                </motion.div>
              </div>

              {/* Navigation Controls */}
              <div className="pt-6 border-t border-gold/25 space-y-4">
                {/* Step Dots */}
                <div className="flex items-center gap-2" aria-hidden="true">
                  {stops.map((stop, idx) => (
                    <button
                      key={stop.id}
                      type="button"
                      tabIndex={-1}
                      onClick={() => setStepIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === stepIndex ? 'w-8 bg-gold' : 'w-2 bg-ivory/25 hover:bg-ivory/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-ivory/5 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy border border-burgundy px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-cream hover:bg-burgundy-dark transition-colors cursor-pointer"
                  >
                    <span>Next Stop</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImmersiveLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
