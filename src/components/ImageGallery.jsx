import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Expand } from 'lucide-react';
import ImmersiveLightbox from './ImmersiveLightbox';

export default function ImageGallery({ gallery = [], monasteryName, monasterySlug }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const lightboxItems = useMemo(
    () =>
      gallery.map((item) => ({
        title: monasteryName,
        description: item.caption,
        imageSrc: item.src,
        imageAlt: item.alt,
        categoryLabel: 'Photographic Gallery',
        monasteryName,
        monasterySlug,
        attribution: item.credit,
        license: item.license,
        sourceTitle: item.sourceTitle,
      })),
    [gallery, monasteryName, monasterySlug]
  );

  if (!gallery.length) return null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {gallery.map((item, idx) => (
          <motion.figure
            key={item.src}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
            className="group overflow-hidden rounded-xl border border-gold/35 bg-cream shadow-[var(--shadow-card)] flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View larger photograph of ${monasteryName}: ${item.caption}`}
              className="relative aspect-[4/3] w-full overflow-hidden bg-ivory text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-burgundy"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/70 text-cream opacity-90 group-hover:opacity-100 group-hover:bg-burgundy transition-all">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="p-4 flex-1 flex flex-col justify-between gap-2">
              <p className="text-sm leading-relaxed text-charcoal">{item.caption}</p>
              <p className="text-[11px] text-charcoal-soft/80">
                Photo: {item.credit} ({item.license})
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <ImmersiveLightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
