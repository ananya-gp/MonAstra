import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, FileText, MapPin, Shield, X } from 'lucide-react';

export default function ImmersiveLightbox({ items = [], activeIndex, onClose, onChangeIndex }) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Exhibition viewer: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-md p-3 sm:p-6 lg:p-10"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gold/35 bg-[#1F1D1B] text-ivory shadow-2xl"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-gold/20 bg-[#1F1D1B]/95 backdrop-blur-md px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                {activeItem.categoryLabel && (
                  <span className="rounded-full border border-gold/45 bg-burgundy/40 px-3 py-1 uppercase tracking-[0.16em] text-gold font-medium">
                    {activeItem.categoryLabel}
                  </span>
                )}
                {items.length > 1 && (
                  <span className="text-ivory/65 font-mono">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close exhibition viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:bg-burgundy hover:border-burgundy transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Exhibition Frame + Metadata */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Image Stage */}
              <div className="lg:col-span-8 relative bg-[#151312] flex items-center justify-center min-h-[300px] sm:min-h-[440px] lg:min-h-[540px] p-4 sm:p-6">
                <motion.img
                  key={activeItem.imageSrc}
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt || activeItem.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                      aria-label="Previous archive image"
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-charcoal/80 text-ivory hover:bg-burgundy transition-colors cursor-pointer shadow-lg"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                      aria-label="Next archive image"
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-charcoal/80 text-ivory hover:bg-burgundy transition-colors cursor-pointer shadow-lg"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Curator Label Panel */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-gold/20 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  {activeItem.isDemoSample && (
                    <span className="inline-block mb-3 rounded-full border border-gold/50 bg-gold/15 px-3 py-0.5 text-[10px] uppercase tracking-[0.16em] text-gold">
                      Representative Study Record
                    </span>
                  )}

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-tight text-cream">
                    {activeItem.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                    {activeItem.description}
                  </p>

                  <dl className="mt-6 space-y-3.5 border-t border-gold/20 pt-5 text-xs">
                    {activeItem.monasteryName && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="uppercase tracking-[0.15em] text-ivory/55">Associated Site</dt>
                          <dd className="mt-0.5 text-ivory/95 font-medium">
                            {activeItem.monasterySlug ? (
                              <Link
                                to={`/explore/${activeItem.monasterySlug}`}
                                onClick={onClose}
                                className="inline-flex items-center gap-1 text-gold hover:underline"
                              >
                                <span>{activeItem.monasteryName}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ) : (
                              activeItem.monasteryName
                            )}
                          </dd>
                        </div>
                      </div>
                    )}

                    {activeItem.dateLabel && (
                      <div className="flex items-start gap-2.5">
                        <Calendar className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="uppercase tracking-[0.15em] text-ivory/55">Historical Date</dt>
                          <dd className="mt-0.5 text-ivory/90">{activeItem.dateLabel}</dd>
                        </div>
                      </div>
                    )}

                    {activeItem.sourceLabel && (
                      <div className="flex items-start gap-2.5">
                        <FileText className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="uppercase tracking-[0.15em] text-ivory/55">Source Reference</dt>
                          <dd className="mt-0.5 text-ivory/90">{activeItem.sourceLabel}</dd>
                        </div>
                      </div>
                    )}

                    {(activeItem.attribution || activeItem.license) && (
                      <div className="flex items-start gap-2.5">
                        <Shield className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="uppercase tracking-[0.15em] text-ivory/55">
                            Attribution &amp; Rights
                          </dt>
                          <dd className="mt-0.5 text-ivory/90">
                            {activeItem.attribution}
                            {activeItem.license ? ` · ${activeItem.license}` : ''}
                          </dd>
                          {activeItem.usageRights && (
                            <dd className="mt-1 text-ivory/65 leading-relaxed">
                              {activeItem.usageRights}
                            </dd>
                          )}
                          {activeItem.sourceTitle && (
                            <dd className="mt-1 text-[11px] text-gold/80 break-all">
                              {activeItem.sourceTitle}
                            </dd>
                          )}
                        </div>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="pt-4 border-t border-gold/20 flex items-center justify-between text-[11px] text-ivory/55">
                  <span>Use Left / Right keys to navigate</span>
                  <span>Esc to close</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
