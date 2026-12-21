import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="pt-36 pb-28 bg-cream min-h-[78vh] flex items-center">
      <div className="editorial-container text-center max-w-xl">
        <p className="text-xs uppercase tracking-[0.28em] text-burgundy font-medium">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium text-charcoal">
          Path Uncharted
        </h1>
        <p className="mt-5 text-base leading-relaxed text-charcoal-soft">
          The page you are looking for has shifted or is not part of the current Monastra Phase 1
          heritage archive.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/" className="btn-outline-dark w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link to="/explore" className="btn-primary w-full sm:w-auto">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Explore Monasteries</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
