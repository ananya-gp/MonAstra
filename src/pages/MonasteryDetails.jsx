import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  Compass,
  History,
  Landmark,
  MapPin,
  Mountain,
  Sparkles,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import ImageGallery from '../components/ImageGallery';
import VirtualJourney from '../components/VirtualJourney';
import CulturalTimeline from '../components/CulturalTimeline';
import ArchiveItemCard from '../components/ArchiveItemCard';
import ImmersiveLightbox from '../components/ImmersiveLightbox';
import { FloralCornerAccent } from '../components/FlowerAnimation';
import { MONASTERIES } from '../data/monasteries';
import { HERITAGE_CATEGORIES, HERITAGE_ITEMS } from '../data/archive';
import { MONASTERY_TIMELINES } from '../data/timelines';
import { VIRTUAL_JOURNEYS } from '../data/journeys';

export default function MonasteryDetails() {
  const { slug } = useParams();
  const [relatedLightboxIndex, setRelatedLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const currentIndex = MONASTERIES.findIndex((m) => m.slug === slug);
  const monastery = currentIndex >= 0 ? MONASTERIES[currentIndex] : null;

  const categoryMap = useMemo(() => {
    const map = {};
    HERITAGE_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const relatedArchiveItems = useMemo(() => {
    if (!monastery) return [];
    const direct = HERITAGE_ITEMS.filter((item) => item.monasterySlug === monastery.slug);
    if (direct.length >= 3) return direct;
    const regional = HERITAGE_ITEMS.filter((item) => item.monasterySlug === null);
    return [...direct, ...regional].slice(0, 3);
  }, [monastery]);

  const relatedLightboxItems = useMemo(
    () =>
      relatedArchiveItems.map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        imageSrc: item.media.src,
        imageAlt: item.media.alt,
        categoryLabel: categoryMap[item.categoryId]?.name || 'Heritage Archive',
        monasteryName: item.monasteryName,
        monasterySlug: item.monasterySlug,
        dateLabel: item.dateLabel,
        sourceLabel: item.sourceReference?.label,
        attribution: item.media.attribution,
        license: item.media.license,
        usageRights: item.media.usageRights,
        sourceTitle: item.media.sourceTitle,
        isDemoSample: Boolean(item.sourceReference?.isDemoSample),
      })),
    [relatedArchiveItems, categoryMap]
  );

  if (!monastery) {
    return (
      <section className="pt-36 pb-28 bg-cream min-h-[75vh] flex items-center">
        <div className="editorial-container text-center max-w-xl">
          <p className="text-xs uppercase tracking-[0.24em] text-burgundy font-medium">
            Archive Entry Unavailable
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-charcoal">
            Monastery Profile Not Found
          </h1>
          <p className="mt-4 text-base text-charcoal-soft">
            The requested monastery dossier does not exist in our archive. Return to the Monastery
            Explorer to browse all documented sites.
          </p>
          <Link to="/explore" className="btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Explore</span>
          </Link>
        </div>
      </section>
    );
  }

  const timelineEvents = MONASTERY_TIMELINES[monastery.slug] || [];
  const journey = VIRTUAL_JOURNEYS[monastery.slug] || null;
  const prevMonastery = MONASTERIES[(currentIndex - 1 + MONASTERIES.length) % MONASTERIES.length];
  const nextMonastery = MONASTERIES[(currentIndex + 1) % MONASTERIES.length];

  const jumpToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <article className="bg-cream min-h-screen">
      {/* Hero Banner */}
      <header className="relative min-h-[68vh] sm:min-h-[74vh] flex items-end overflow-hidden bg-charcoal pt-28 pb-14">
        <motion.div
          initial={shouldReduceMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={monastery.heroImage}
            alt={monastery.gallery?.[0]?.alt || monastery.name}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/45 to-charcoal/55"
          aria-hidden="true"
        />

        <div className="editorial-container relative z-10 text-ivory">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-charcoal/55 backdrop-blur-sm px-4 py-2 text-xs uppercase tracking-[0.16em] text-gold hover:bg-burgundy hover:text-cream transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Explore</span>
          </Link>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.26em] text-gold font-medium">
              {monastery.regionLabel}
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.04] text-cream">
              {monastery.name}
            </h1>
            <p className="mt-2 font-serif italic text-xl sm:text-2xl text-gold/90">
              {monastery.tibetanName}
            </p>
          </motion.div>

          {/* Metadata Strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-gold/30 pt-6 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/65">Location</p>
                <p className="text-ivory/95 font-medium">{monastery.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Landmark className="h-4 w-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/65">Founded</p>
                <p className="text-ivory/95 font-medium">{monastery.founded}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/65">Lineage</p>
                <p className="text-ivory/95 font-medium">{monastery.lineage}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Compass className="h-4 w-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/65">Coordinates</p>
                <p className="text-ivory/95 font-mono text-xs mt-0.5">
                  {monastery.coordinates[0].toFixed(4)}° N, {monastery.coordinates[1].toFixed(4)}° E
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dossier Section Jump Strip */}
      <nav
        aria-label="Monastery dossier sections"
        className="border-b border-gold/30 bg-ivory/85 backdrop-blur-sm"
      >
        <div className="editorial-container py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => jumpToSection('dossier-overview')}
              className="rounded-full border border-gold/45 bg-cream px-3.5 py-1.5 font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition-colors cursor-pointer"
            >
              Overview &amp; Architecture
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('virtual-journey')}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-cream px-3.5 py-1.5 font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition-colors cursor-pointer"
            >
              <Compass className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
              <span>Virtual Journey</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('cultural-timeline')}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-cream px-3.5 py-1.5 font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition-colors cursor-pointer"
            >
              <History className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
              <span>Cultural Timeline</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('related-archive')}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-cream px-3.5 py-1.5 font-medium text-charcoal hover:border-burgundy hover:text-burgundy transition-colors cursor-pointer"
            >
              <Archive className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
              <span>Archive Records</span>
            </button>
          </div>

          <Link
            to={`/archive?monastery=${monastery.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-burgundy hover:underline"
          >
            <span>Open in Heritage Archive</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </nav>

      {/* Main Editorial Body */}
      <div id="dossier-overview" className="editorial-container py-16 sm:py-24 relative">
        <FloralCornerAccent className="hidden xl:block absolute top-10 right-6 w-32 h-32 opacity-40" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Narrative Columns */}
          <div className="lg:col-span-8 space-y-14">
            <ScrollReveal variant="fadeUp">
              <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-burgundy font-medium mb-3">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                <span>Introduction</span>
              </div>
              <p className="font-serif text-2xl sm:text-[1.75rem] leading-relaxed text-charcoal">
                {monastery.introduction}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" className="pt-8 border-t border-gold/30">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                Historical Overview
              </h2>
              <p className="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-charcoal-soft">
                {monastery.historicalOverview}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" className="pt-8 border-t border-gold/30">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                Cultural Significance
              </h2>
              <p className="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-charcoal-soft">
                {monastery.culturalSignificance}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" className="pt-8 border-t border-gold/30">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                Architecture &amp; Sacred Art
              </h2>
              <p className="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-charcoal-soft">
                {monastery.architecture}
              </p>
            </ScrollReveal>
          </div>

          {/* Editorial Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <ScrollReveal
              variant="fadeRight"
              className="rounded-2xl border border-gold/40 bg-ivory/80 p-6 sm:p-7 shadow-[var(--shadow-card)] lg:sticky lg:top-28"
            >
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Heritage Highlights
              </h3>
              <ul className="mt-5 space-y-3.5">
                {monastery.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-soft"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-burgundy shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-gold/30 space-y-3 text-xs text-charcoal-soft">
                <div className="flex items-start gap-2.5">
                  <Mountain className="h-4 w-4 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="uppercase tracking-[0.14em] text-charcoal font-medium block">
                      Setting &amp; Elevation
                    </span>
                    <span className="mt-0.5 block">{monastery.altitude}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-gold/30 flex flex-col gap-3">
                <Link
                  to={`/archive?monastery=${monastery.slug}`}
                  className="btn-outline-dark w-full justify-center"
                >
                  <Archive className="h-4 w-4" aria-hidden="true" />
                  <span>View Archive Records</span>
                </Link>
                <Link to="/explore" className="btn-primary w-full justify-center">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Explore</span>
                </Link>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>

      {/* Phase 2: Virtual Heritage Journey */}
      {journey && <VirtualJourney journey={journey} />}

      {/* Phase 2: Cultural & Historical Timeline */}
      {timelineEvents.length > 0 && (
        <CulturalTimeline
          events={timelineEvents}
          monasteryName={monastery.name}
          monasterySlug={monastery.slug}
        />
      )}

      {/* Phase 1 Architectural & Photographic Gallery */}
      <section className="editorial-container py-16 sm:py-20">
        <ScrollReveal variant="fadeUp" className="mb-8">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-burgundy font-medium mb-3">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <span>Visual Archive</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
            Architectural &amp; Photographic Gallery
          </h2>
          <p className="mt-2 text-sm text-charcoal-soft">
            Select any photograph to enter full-screen exhibition view.
          </p>
        </ScrollReveal>

        <ImageGallery
          gallery={monastery.gallery}
          monasteryName={monastery.name}
          monasterySlug={monastery.slug}
        />
      </section>

      {/* Phase 2: Connected Heritage Archive Records */}
      {relatedArchiveItems.length > 0 && (
        <section
          id="related-archive"
          className="bg-ivory/75 border-t border-gold/30 py-16 sm:py-20"
        >
          <div className="editorial-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-burgundy font-medium mb-3">
                  <Archive className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>Connected Records</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                  Related Heritage Archive Items
                </h2>
                <p className="mt-2 text-sm text-charcoal-soft max-w-xl">
                  Catalogued artifacts, documents, and cultural traditions linked to {monastery.name}.
                </p>
              </div>

              <Link
                to={`/archive?monastery=${monastery.slug}`}
                className="btn-outline-dark shrink-0"
              >
                <span>Browse Full Archive</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedArchiveItems.map((item, idx) => (
                <ArchiveItemCard
                  key={item.id}
                  item={item}
                  category={categoryMap[item.categoryId]}
                  index={idx}
                  onInspect={() => setRelatedLightboxIndex(idx)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Prev / Next Dossier Navigation */}
      <div className="editorial-container pb-20">
        <nav
          aria-label="Adjacent monastery profiles"
          className="pt-10 border-t border-gold/35 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          <Link
            to={`/explore/${prevMonastery.slug}`}
            className="group flex items-center gap-3 rounded-xl border border-gold/35 bg-ivory/65 px-5 py-4 hover:border-burgundy/50 transition-colors"
          >
            <ArrowLeft
              className="h-4 w-4 text-burgundy transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                Previous Monastery
              </span>
              <span className="font-serif text-xl font-semibold text-charcoal group-hover:text-burgundy transition-colors">
                {prevMonastery.name}
              </span>
            </div>
          </Link>

          <Link
            to={`/explore/${nextMonastery.slug}`}
            className="group flex items-center justify-between sm:justify-end gap-3 rounded-xl border border-gold/35 bg-ivory/65 px-5 py-4 hover:border-burgundy/50 transition-colors text-right"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                Next Monastery
              </span>
              <span className="font-serif text-xl font-semibold text-charcoal group-hover:text-burgundy transition-colors">
                {nextMonastery.name}
              </span>
            </div>
            <ArrowRight
              className="h-4 w-4 text-burgundy transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </div>

      <ImmersiveLightbox
        items={relatedLightboxItems}
        activeIndex={relatedLightboxIndex}
        onClose={() => setRelatedLightboxIndex(null)}
        onChangeIndex={setRelatedLightboxIndex}
      />
    </article>
  );
}
