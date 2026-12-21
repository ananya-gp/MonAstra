import ScrollReveal from './ScrollReveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <ScrollReveal
      variant="fadeUp"
      className={`${isCenter ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] font-medium mb-4 ${
            isCenter ? 'justify-center' : ''
          } ${isDark ? 'text-gold' : 'text-burgundy'}`}
        >
          <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
          <span>{eyebrow}</span>
          {isCenter && <span className="h-px w-7 bg-gold/80" aria-hidden="true" />}
        </div>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-medium ${
          isDark ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${
            isDark ? 'text-ivory/80' : 'text-charcoal-soft'
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
