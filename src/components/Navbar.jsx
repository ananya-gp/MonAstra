import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X, Compass } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Archive', to: '/archive' },
  { label: 'Heritage', to: '/#heritage', hash: 'heritage' },
  { label: 'About', to: '/#about', hash: 'about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const isHome = location.pathname === '/';
  const useLightText = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (event, item) => {
    setMobileOpen(false);
    if (item.hash) {
      event.preventDefault();

      if (location.pathname === '/') {
        const el = document.getElementById(item.hash);
        if (el) {
          el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }
      } else {
        navigate(`/#${item.hash}`);
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        useLightText
          ? 'bg-gradient-to-b from-charcoal/55 via-charcoal/25 to-transparent py-5'
          : 'bg-cream/92 backdrop-blur-md border-b border-gold/30 py-3.5 shadow-[0_8px_30px_-18px_rgba(41,38,36,0.22)]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="editorial-container flex items-center justify-between gap-6"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4 rounded-sm"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
              useLightText
                ? 'border-gold/70 bg-charcoal/35 text-gold group-hover:bg-burgundy group-hover:border-gold'
                : 'border-burgundy/25 bg-ivory text-burgundy group-hover:bg-burgundy group-hover:text-cream'
            }`}
          >
            <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M16 5C18.4 10 22 13.5 22 18C22 21.4 19.3 24 16 24C12.7 24 10 21.4 10 18C10 13.5 13.6 10 16 5Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 10.5C12 12.2 7.5 16 6.5 20.5C9.5 22.8 12.7 23.8 16 23.8C19.3 23.8 22.5 22.8 25.5 20.5C24.5 16 20 12.2 16 10.5Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.75"
              />
              <circle cx="16" cy="17.5" r="1.8" fill="currentColor" />
            </svg>
          </span>

          <span className="flex flex-col">
            <span
              className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.16em] leading-none transition-colors duration-300 ${
                useLightText ? 'text-cream' : 'text-charcoal'
              }`}
            >
              MONASTRA
            </span>
            <span
              className={`mt-1 text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                useLightText ? 'text-gold/90' : 'text-burgundy/80'
              }`}
            >
              Sikkim Heritage
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/' && !location.hash
                  : item.hash
                  ? location.pathname === '/' && location.hash === `#${item.hash}`
                  : location.pathname.startsWith(item.to);

              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`relative py-1.5 text-sm font-medium tracking-[0.06em] transition-colors duration-300 group ${
                      useLightText
                        ? 'text-cream/90 hover:text-gold'
                        : isActive
                        ? 'text-burgundy'
                        : 'text-charcoal/85 hover:text-burgundy'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 bottom-0 h-[1.5px] bg-gold transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            to="/explore"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300 ${
              useLightText
                ? 'bg-cream text-burgundy hover:bg-gold hover:text-charcoal shadow-md'
                : 'bg-burgundy text-cream hover:bg-burgundy-dark shadow-[0_8px_20px_-8px_rgba(114,47,61,0.55)]'
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Explore Now</span>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            useLightText
              ? 'border-cream/35 text-cream bg-charcoal/30 hover:bg-charcoal/50'
              : 'border-gold/50 text-charcoal bg-ivory/70 hover:bg-ivory'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-cream/98 backdrop-blur-lg border-t border-gold/30 shadow-xl"
          >
            <div className="editorial-container py-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className="py-3 px-2 text-base font-medium text-charcoal hover:text-burgundy border-b border-gold/20 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/explore"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-4 w-full justify-center"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Explore Now</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
