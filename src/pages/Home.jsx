import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Layers, MapPin, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import MonasteryCard from '../components/MonasteryCard';
import FlowerAnimation, { FloralCornerAccent } from '../components/FlowerAnimation';
import { MONASTERIES, SIKKIM_MEDIA } from '../data/monasteries';

const PRESERVATION_PILLARS = [
  {
    icon: Layers,
    title: 'Architectural Record',
    description:
      'Documenting timber joinery, stone masonry, chorten geometry, and painted facades shaped across three centuries of Himalayan craftsmanship.',
    accent: 'bg-sage/20 text-charcoal border-sage/50',
  },
  {
    icon: BookOpen,
    title: 'Living Oral & Textual Lore',
    description:
      'Preserving verified histories of Sikkim’s founding lamas, monastic lineages, and seasonal festivals without mythologized distortion.',
    accent: 'bg-blush/25 text-charcoal border-blush/60',
  },
  {
    icon: ShieldCheck,
    title: 'Open Cultural Stewardship',
    description:
      'Presenting public heritage knowledge with transparent attribution, respectful framing, and geographic context for learners worldwide.',
    accent: 'bg-gold/20 text-charcoal border-gold/55',
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Section A: Introduction */}
      <section
        id="introduction"
        className="relative py-20 sm:py-28 bg-cream overflow-hidden border-b border-gold/25"
      >
        <div id="about" className="sr-only" aria-hidden="true" />
        <FloralCornerAccent className="hidden md:block absolute top-6 right-6 w-36 h-36 opacity-55" />

        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <ScrollReveal variant="fadeLeft" className="lg:col-span-6">
            <div className="relative">
              <div
                className="absolute -inset-3 sm:-inset-4 rounded-2xl border border-gold/40 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ivory shadow-[var(--shadow-editorial)]">
                <img
                  src={SIKKIM_MEDIA.introEditorial.src}
                  alt={SIKKIM_MEDIA.introEditorial.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] tracking-wide text-charcoal-soft/75">
                {SIKKIM_MEDIA.introEditorial.alt} · Photo by {SIKKIM_MEDIA.introEditorial.credit} (
                {SIKKIM_MEDIA.introEditorial.license})
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeRight" delay={0.1} className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-burgundy font-medium mb-4">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              <span>About Monastra</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-charcoal">
              Beyond Places. Into Stories.
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-charcoal-soft">
              High along the mist-veiled ridges of Sikkim, centuries-old monasteries preserve more
              than stone and timber—they hold living lineages of philosophy, sacred art, and
              collective memory.
            </p>

            <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
              <strong className="font-medium text-charcoal">MONASTRA</strong> is a digital heritage
              platform created to safeguard and illuminate these sanctuaries. Rather than treating
              sacred sites as fleeting stops on an itinerary, we invite visitors to slow down and
              engage with their architecture, founding narratives, and cultural significance.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-gold/30 max-w-md">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-burgundy">17th c.</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-charcoal-soft">
                  Earliest Foundations
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-burgundy">5 Sites</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-charcoal-soft">
                  Curated Phase 1 Archive
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section B: Featured Monasteries */}
      <section className="py-20 sm:py-28 bg-ivory relative overflow-hidden">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Curated Collection"
              title="Discover the Sacred Heritage"
              subtitle="Five landmark monasteries spanning East and West Sikkim—each carrying a distinct architectural idiom and spiritual lineage."
              align="left"
            />
            <ScrollReveal variant="fadeUp" delay={0.12}>
              <Link to="/explore" className="btn-outline-dark shrink-0">
                <span>View All on Map</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7 lg:gap-8">
            {MONASTERIES.map((monastery, index) => (
              <MonasteryCard
                key={monastery.id}
                monastery={monastery}
                index={index}
                ctaLabel="Discover More"
                className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section C: Explore Sikkim */}
      <section className="py-20 sm:py-28 bg-charcoal text-ivory relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(215, 185, 142, 0.25), transparent 55%)',
          }}
          aria-hidden="true"
        />

        <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <ScrollReveal variant="fadeLeft" className="lg:col-span-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-gold font-medium mb-4">
              <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
              <span>Sacred Geography</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-cream">
              Where Mountains Cradle Centuries of Faith
            </h2>

            <p className="mt-6 text-base leading-relaxed text-ivory/80">
              Nestled between Nepal, Bhutan, and Tibet beneath the massif of Mount Khangchendzonga,
              Sikkim&apos;s steep river valleys and forested ridges shaped how each monastery was sited.
              From Yuksom&apos;s ancient coronation grounds to Gangtok&apos;s high ridge sanctuaries,
              geography and devotion are inseparable.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-gold/90">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-ivory/5 px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Gangtok District
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-ivory/5 px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Gyalshing District
              </span>
            </div>

            <div className="mt-8">
              <Link to="/explore#map" className="btn-primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Explore Map</span>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scaleReveal" delay={0.1} className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-gold/35 shadow-2xl">
              <img
                src={SIKKIM_MEDIA.exploreSikkim.src}
                alt={SIKKIM_MEDIA.exploreSikkim.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ivory/85">
                <span className="font-serif italic text-base text-gold">
                  The Kangchenjunga Himalayan Watershed
                </span>
                <span className="text-[11px] opacity-80">
                  Photo: {SIKKIM_MEDIA.exploreSikkim.credit} ({SIKKIM_MEDIA.exploreSikkim.license})
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section D: Heritage Preservation */}
      <section id="heritage" className="py-20 sm:py-28 bg-cream relative overflow-hidden">
        <FloralCornerAccent className="hidden lg:block absolute bottom-6 left-6 w-36 h-36 rotate-180 opacity-45" />

        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <ScrollReveal variant="fadeUp" className="lg:col-span-6">
              <SectionHeading
                eyebrow="Digital Preservation"
                title="Why Digital Heritage Matters"
                subtitle="Himalayan monasteries face seismic vulnerability, shifting weather, and the quiet passage of time. Thoughtful digital archiving ensures their craftsmanship and memory remain accessible for future generations."
                align="left"
              />

              <div className="mt-10 space-y-4">
                {PRESERVATION_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <ScrollReveal
                      key={pillar.title}
                      variant="fadeLeft"
                      delay={0.08 * (idx + 1)}
                      className="rounded-xl border border-gold/30 bg-ivory/65 p-5 transition-colors hover:border-gold"
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-charcoal">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link to="/archive" className="btn-outline-dark">
                  <span>Open Digital Heritage Archive</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fadeRight" delay={0.12} className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-gold/40 bg-ivory shadow-[var(--shadow-editorial)]">
                  <img
                    src={SIKKIM_MEDIA.heritagePreservation.src}
                    alt={SIKKIM_MEDIA.heritagePreservation.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-soft/80">
                  <span>Carved woodwork &amp; painted monastic detail, West Sikkim</span>
                  <span>
                    Photo: {SIKKIM_MEDIA.heritagePreservation.credit} (
                    {SIKKIM_MEDIA.heritagePreservation.license})
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section E: Final Call to Action */}
      <section className="relative py-24 sm:py-32 bg-ivory border-t border-gold/30 overflow-hidden">
        <FlowerAnimation density="subtle" />

        <div className="editorial-container relative z-10 text-center max-w-3xl">
          <ScrollReveal variant="scaleReveal">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-burgundy font-medium mb-5">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>Begin Your Journey</span>
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-charcoal">
              Every Heritage Has a Story.
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-charcoal-soft max-w-xl mx-auto">
              Step into our interactive Sikkim archive—filter by district, locate sacred hilltops
              on the map, and study each monastery&apos;s living history.
            </p>

            <div className="mt-9">
              <Link to="/explore" className="btn-primary">
                <span>Begin Exploring</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
