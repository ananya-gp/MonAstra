import { Link } from 'react-router-dom';
import { MONASTERIES, IMAGE_ATTRIBUTIONS } from '../data/monasteries';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory border-t border-gold/25">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-gold/20">
          {/* Brand & Project Summary */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl font-semibold tracking-[0.16em] text-cream">
                MONASTRA
              </span>
            </Link>
            <p className="mt-1.5 font-serif italic text-lg text-gold">
              Where heritage lives on.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
              A digital heritage archive dedicated to documenting the living spiritual traditions,
              monastic architecture, and historic sanctuaries of Sikkim in the Eastern Himalayas.
            </p>
          </div>

          {/* Primary Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-medium mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-gold transition-colors">
                  Explore Monasteries
                </Link>
              </li>
              <li>
                <Link to="/archive" className="hover:text-gold transition-colors">
                  Heritage Archive
                </Link>
              </li>
              <li>
                <Link to="/#heritage" className="hover:text-gold transition-colors">
                  Heritage Preservation
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-gold transition-colors">
                  About Monastra
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Profiles */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-medium mb-4">
              Monastery Archives
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-ivory/80">
              {MONASTERIES.map((m) => (
                <li key={m.id}>
                  <Link
                    to={`/explore/${m.slug}`}
                    className="hover:text-gold transition-colors inline-flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold/75" aria-hidden="true" />
                    <span>{m.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Attribution & Disclaimer */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-gold/90 font-medium mb-3">
              Data &amp; Photographic Attribution
            </h4>
            <p className="text-xs leading-relaxed text-ivory/65 mb-2">
              Geographic coordinates and historical summaries are referenced from public records
              including OpenStreetMap, Wikipedia, and Sikkim Tourism / Ecclesiastical public heritage archives.
              All map tiles are provided by OpenStreetMap contributors.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-ivory/60">
              {IMAGE_ATTRIBUTIONS.map((attr) => (
                <li key={attr.subject}>
                  <span className="text-ivory/80 font-medium">{attr.subject}:</span> {attr.credits}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <div className="inline-block rounded-xl border border-gold/25 bg-ivory/5 p-4 text-left lg:text-right">
              <p className="text-xs font-medium text-gold uppercase tracking-[0.16em] mb-1.5">
                Educational Disclaimer
              </p>
              <p className="text-xs leading-relaxed text-ivory/70">
                MONASTRA is an independent educational and cultural portfolio project created to
                celebrate Sikkim&apos;s monastic heritage. It is not officially affiliated with,
                endorsed by, or representative of any monastery administration or governmental authority.
              </p>
            </div>
            <p className="mt-4 text-[11px] text-ivory/50">
              &copy; {CURRENT_YEAR} MONASTRA Digital Heritage Archive · Phase 2
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
