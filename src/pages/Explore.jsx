import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import MonasteryCard from '../components/MonasteryCard';
import ExploreMap from '../components/ExploreMap';
import { DISTRICTS, MONASTERIES } from '../data/monasteries';

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [selectedMonasteryId, setSelectedMonasteryId] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredMonasteries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MONASTERIES.filter((monastery) => {
      const matchesDistrict =
        selectedDistrict === 'All Districts' || monastery.district === selectedDistrict;

      if (!query) return matchesDistrict;

      const searchableText = [
        monastery.name,
        monastery.tibetanName,
        monastery.location,
        monastery.district,
        monastery.lineage,
      ]
        .join(' ')
        .toLowerCase();

      return matchesDistrict && searchableText.includes(query);
    });
  }, [searchQuery, selectedDistrict]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedDistrict !== 'All Districts';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedDistrict('All Districts');
    setSelectedMonasteryId(null);
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 bg-cream min-h-screen">
      {/* Header */}
      <section className="editorial-container pb-10 border-b border-gold/30">
        <SectionHeading
          eyebrow="Interactive Archive"
          title="Monastery Explorer"
          subtitle="Search Sikkim’s sacred monasteries by name or district, trace their exact coordinates across the Eastern Himalayas, and open detailed architectural dossiers."
          align="left"
        />

        {/* Search & Filter Toolbar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-10 rounded-2xl border border-gold/40 bg-ivory/75 p-4 sm:p-6 shadow-[var(--shadow-card)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <label htmlFor="monastery-search" className="sr-only">
                Search monasteries by name
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-burgundy/75"
                aria-hidden="true"
              />
              <input
                id="monastery-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search monastery name, lineage, or town..."
                className="w-full rounded-full border border-gold/50 bg-cream pl-11 pr-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/65 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15 transition-all"
              />
            </div>

            {/* District Filter Pills */}
            <div
              className="lg:col-span-6 flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter by district"
            >
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-charcoal-soft mr-1">
                <SlidersHorizontal className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                District:
              </span>
              {DISTRICTS.map((district) => {
                const active = selectedDistrict === district;
                return (
                  <button
                    key={district}
                    type="button"
                    onClick={() => {
                      setSelectedDistrict(district);
                      setSelectedMonasteryId(null);
                    }}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.06em] transition-all cursor-pointer ${
                      active
                        ? 'bg-burgundy text-cream shadow-sm'
                        : 'bg-cream text-charcoal border border-gold/45 hover:border-burgundy/50 hover:text-burgundy'
                    }`}
                  >
                    {district}
                  </button>
                );
              })}
            </div>

            {/* Clear Filters */}
            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                type="button"
                onClick={handleClearFilters}
                disabled={!hasActiveFilters}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-all ${
                  hasActiveFilters
                    ? 'border border-burgundy/35 bg-cream text-burgundy hover:bg-burgundy hover:text-cream cursor-pointer'
                    : 'border border-gold/25 bg-cream/50 text-charcoal-soft/45 cursor-not-allowed'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gold/25 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-soft">
            <span>
              Showing <strong className="text-charcoal">{filteredMonasteries.length}</strong> of{' '}
              {MONASTERIES.length} monasteries
            </span>
            <span className="hidden sm:inline">
              Select any map marker or card to inspect its dossier
            </span>
          </div>
        </motion.div>
      </section>

      {/* Interactive Map Section */}
      <section id="map" className="editorial-container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <ExploreMap
              monasteries={filteredMonasteries}
              selectedId={selectedMonasteryId}
              onSelect={setSelectedMonasteryId}
            />
          </div>

          {/* Quick Map Index */}
          <aside className="lg:col-span-4 rounded-2xl border border-gold/40 bg-ivory/75 p-5 sm:p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-serif text-2xl font-semibold text-charcoal">
              Map Coordinates Index
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-charcoal-soft">
              Click any monastery below to focus its location on the interactive map.
            </p>

            {filteredMonasteries.length === 0 ? (
              <p className="mt-6 text-sm text-charcoal-soft italic">
                No sites match your current filter.
              </p>
            ) : (
              <ul className="mt-5 space-y-2.5">
                {filteredMonasteries.map((m) => {
                  const isSelected = selectedMonasteryId === m.id;
                  return (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedMonasteryId(m.id)}
                        className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-burgundy bg-cream shadow-sm'
                            : 'border-gold/30 bg-cream/70 hover:border-gold hover:bg-cream'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-serif text-lg font-semibold text-charcoal leading-tight">
                              {m.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-burgundy font-medium">
                              {m.district} · {m.lineage}
                            </p>
                          </div>
                          <MapPin
                            className={`h-4 w-4 shrink-0 mt-1 ${
                              isSelected ? 'text-burgundy' : 'text-gold-deep'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1.5 text-[11px] font-mono text-charcoal-soft/80">
                          {m.coordinates[0].toFixed(4)}° N, {m.coordinates[1].toFixed(4)}° E
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>
        </div>
      </section>

      {/* Monastery Cards Grid */}
      <section className="editorial-container pt-6">
        {filteredMonasteries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredMonasteries.map((monastery, index) => (
              <MonasteryCard
                key={monastery.id}
                monastery={monastery}
                index={index}
                ctaLabel="Explore Details"
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gold/40 bg-ivory/75 p-12 text-center max-w-xl mx-auto my-8">
            <h3 className="font-serif text-3xl font-medium text-charcoal">
              No Monasteries Found
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
              No monastery profiles matched &ldquo;{searchQuery}&rdquo; in {selectedDistrict}. Clear
              your search or switch districts to browse all five heritage sites.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="btn-primary mt-6"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
