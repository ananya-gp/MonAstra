import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpDown,
  Camera,
  FileText,
  Flame,
  Landmark,
  Palette,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ArchiveItemCard from '../components/ArchiveItemCard';
import ImmersiveLightbox from '../components/ImmersiveLightbox';
import { FloralCornerAccent } from '../components/FlowerAnimation';
import { MONASTERIES, SIKKIM_MEDIA } from '../data/monasteries';
import {
  ARCHIVE_SORT_OPTIONS,
  HERITAGE_CATEGORIES,
  HERITAGE_ITEMS,
} from '../data/archive';

const CATEGORY_ICONS = {
  'historical-photography': Camera,
  'monastery-architecture': Landmark,
  'buddhist-artwork-and-murals': Palette,
  'historical-documents': FileText,
  'cultural-traditions': Sparkles,
  'festivals-and-celebrations': Flame,
};

export default function HeritageArchive() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialMonastery = searchParams.get('monastery') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    HERITAGE_CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [selectedMonastery, setSelectedMonastery] = useState(initialMonastery);
  const [sortBy, setSortBy] = useState('chronological-asc');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const categoryMap = useMemo(() => {
    const map = {};
    HERITAGE_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = {};
    HERITAGE_ITEMS.forEach((item) => {
      counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
    });
    return counts;
  }, []);

  const syncUrlParams = (cat, mon) => {
    const next = {};
    if (cat && cat !== 'all') next.category = cat;
    if (mon && mon !== 'all') next.monastery = mon;
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setLightboxIndex(null);
    syncUrlParams(catId, selectedMonastery);
  };

  const handleMonasteryChange = (monValue) => {
    setSelectedMonastery(monValue);
    setLightboxIndex(null);
    syncUrlParams(selectedCategory, monValue);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedMonastery('all');
    setSortBy('chronological-asc');
    setLightboxIndex(null);
    setSearchParams({}, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = HERITAGE_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categoryId === selectedCategory;

      const matchesMonastery =
        selectedMonastery === 'all'
          ? true
          : selectedMonastery === 'regional'
          ? item.monasterySlug === null
          : item.monasterySlug === selectedMonastery;

      if (!matchesCategory || !matchesMonastery) return false;
      if (!query) return true;

      const searchable = [
        item.title,
        item.description,
        item.monasteryName,
        item.dateLabel,
        item.sourceReference?.label,
        categoryMap[item.categoryId]?.name,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });

    const sorted = [...filtered];
    if (sortBy === 'chronological-asc') {
      sorted.sort((a, b) => a.sortYear - b.sortYear);
    } else if (sortBy === 'chronological-desc') {
      sorted.sort((a, b) => b.sortYear - a.sortYear);
    } else {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [searchQuery, selectedCategory, selectedMonastery, sortBy, categoryMap]);

  const lightboxItems = useMemo(
    () =>
      filteredItems.map((item) => ({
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
    [filteredItems, categoryMap]
  );

  const activeCategoryObj =
    selectedCategory !== 'all' ? categoryMap[selectedCategory] : null;

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedMonastery !== 'all' ||
    sortBy !== 'chronological-asc';

  return (
    <div className="bg-cream min-h-screen">
      {/* Museum Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[60vh] flex items-end overflow-hidden bg-charcoal pt-32 pb-16 border-b border-gold/30"
      >
        <motion.div
          className="absolute inset-0"
          style={shouldReduceMotion ? {} : { y: heroY }}
        >
          <img
            src={SIKKIM_MEDIA.heritagePreservation.src}
            alt={SIKKIM_MEDIA.heritagePreservation.alt}
            className="h-full w-full object-cover object-center opacity-55"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/65"
          aria-hidden="true"
        />

        <div className="editorial-container relative z-10 text-ivory">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-gold font-medium mb-4">
              <span className="h-px w-8 bg-gold/80" aria-hidden="true" />
              <span>Digital Heritage Archive · Collection</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.05] text-cream">
              Preserving Stories Beyond Time
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/85 max-w-2xl">
              Explore the art, architecture, traditions and historical memories that make
              Sikkim&apos;s monasteries unique.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Curated Category Gallery Strip */}
      <section className="editorial-container pt-14 pb-8 relative">
        <FloralCornerAccent className="hidden xl:block absolute top-6 right-6 w-28 h-28 opacity-40" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading
            eyebrow="Curatorial Collections"
            title="Six Archive Disciplines"
            subtitle="Filter the digital collection by museum discipline, monastery, or historical era."
            align="left"
          />

          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`self-start sm:self-auto rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-burgundy text-cream shadow-sm'
                : 'border border-gold/55 bg-ivory text-charcoal hover:border-burgundy/60 hover:text-burgundy'
            }`}
          >
            All Collections ({HERITAGE_ITEMS.length})
          </button>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          role="group"
          aria-label="Archive categories"
        >
          {HERITAGE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || FileText;
            const active = selectedCategory === category.id;
            const count = categoryCounts[category.id] || 0;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(active ? 'all' : category.id)}
                aria-pressed={active}
                className={`group text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                  active
                    ? 'border-burgundy bg-burgundy text-cream shadow-[var(--shadow-editorial)]'
                    : `${category.accentClass} hover:border-gold hover:shadow-[var(--shadow-card)]`
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                      active
                        ? 'border-gold/55 bg-charcoal/30 text-gold'
                        : 'border-gold/45 bg-cream text-burgundy'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono ${
                      active ? 'bg-cream/15 text-gold' : 'bg-cream/85 text-charcoal-soft'
                    }`}
                  >
                    {count} {count === 1 ? 'record' : 'records'}
                  </span>
                </div>

                <h2
                  className={`mt-4 font-serif text-2xl font-semibold leading-snug ${
                    active ? 'text-cream' : 'text-charcoal'
                  }`}
                >
                  {category.name}
                </h2>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    active ? 'text-ivory/85' : 'text-charcoal-soft'
                  }`}
                >
                  {category.shortDescription}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Category Curator Note */}
        {activeCategoryObj && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-xl border border-gold/50 bg-ivory/85 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-burgundy font-medium">
                Curator&apos;s Note · {activeCategoryObj.name}
              </p>
              <p className="mt-1 text-sm text-charcoal-soft leading-relaxed">
                {activeCategoryObj.curatorNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="shrink-0 rounded-full border border-burgundy/35 bg-cream px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-burgundy hover:bg-burgundy hover:text-cream transition-colors cursor-pointer"
            >
              Show All
            </button>
          </motion.div>
        )}
      </section>

      {/* Search, Monastery Filter & Sort Toolbar */}
      <section className="editorial-container pb-10">
        <div className="rounded-2xl border border-gold/40 bg-ivory/80 p-4 sm:p-6 shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="lg:col-span-4 relative">
              <label htmlFor="archive-search" className="sr-only">
                Search archive records
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-burgundy/75"
                aria-hidden="true"
              />
              <input
                id="archive-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setLightboxIndex(null);
                }}
                placeholder="Search title, artifact, or source..."
                className="w-full rounded-full border border-gold/50 bg-cream pl-11 pr-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/65 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15"
              />
            </div>

            {/* Monastery Filter */}
            <div className="lg:col-span-3">
              <label htmlFor="archive-monastery-filter" className="sr-only">
                Filter by monastery
              </label>
              <select
                id="archive-monastery-filter"
                value={selectedMonastery}
                onChange={(e) => handleMonasteryChange(e.target.value)}
                className="w-full rounded-full border border-gold/50 bg-cream px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15 cursor-pointer"
              >
                <option value="all">All Monasteries &amp; Regional</option>
                {MONASTERIES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name}
                  </option>
                ))}
                <option value="regional">Sikkim Regional Archive</option>
              </select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-3 relative">
              <label htmlFor="archive-sort" className="sr-only">
                Sort archive items
              </label>
              <ArrowUpDown
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gold-deep"
                aria-hidden="true"
              />
              <select
                id="archive-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setLightboxIndex(null);
                }}
                className="w-full rounded-full border border-gold/50 bg-cream pl-10 pr-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15 cursor-pointer"
              >
                {ARCHIVE_SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear */}
            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                type="button"
                onClick={handleClearFilters}
                disabled={!hasActiveFilters}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] w-full lg:w-auto transition-all ${
                  hasActiveFilters
                    ? 'border border-burgundy/35 bg-cream text-burgundy hover:bg-burgundy hover:text-cream cursor-pointer'
                    : 'border border-gold/25 bg-cream/50 text-charcoal-soft/45 cursor-not-allowed'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-4 pt-3 border-t border-gold/25 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-soft"
          >
            <span>
              Displaying <strong className="text-charcoal">{filteredItems.length}</strong> of{' '}
              {HERITAGE_ITEMS.length} catalogued heritage records
            </span>
            <span>Select any photograph or plate to open the full-screen exhibition viewer</span>
          </div>
        </div>
      </section>

      {/* Archive Grid */}
      <section className="editorial-container pb-24">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredItems.map((item, idx) => (
              <ArchiveItemCard
                key={item.id}
                item={item}
                category={categoryMap[item.categoryId]}
                index={idx}
                onInspect={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gold/40 bg-ivory/75 p-12 text-center max-w-xl mx-auto my-6">
            <h3 className="font-serif text-3xl font-medium text-charcoal">
              No Matching Archive Records
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
              No catalogued artifacts or historical photographs matched your current search and
              filter combination.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="btn-primary mt-6"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Archive Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Immersive Lightbox */}
      <ImmersiveLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
