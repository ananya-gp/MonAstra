import { useReducedMotion } from 'motion/react';

const PETALS = [
  { id: 1, left: '6%', size: 13, duration: 15.5, delay: -2.2, swayDuration: 5.2, drift: '36px', sway: '18px', rotate: '220deg', opacity: 0.62, tone: '#E8C7C5' },
  { id: 2, left: '14%', size: 10, duration: 18.0, delay: -9.0, swayDuration: 6.1, drift: '-28px', sway: '24px', rotate: '-190deg', opacity: 0.55, tone: '#FCF9F3' },
  { id: 3, left: '22%', size: 16, duration: 14.2, delay: -5.4, swayDuration: 4.8, drift: '54px', sway: '20px', rotate: '280deg', opacity: 0.68, tone: '#E8C7C5' },
  { id: 4, left: '31%', size: 11, duration: 19.6, delay: -12.1, swayDuration: 5.7, drift: '-34px', sway: '16px', rotate: '175deg', opacity: 0.48, tone: '#D7B98E' },
  { id: 5, left: '42%', size: 14, duration: 16.4, delay: -4.1, swayDuration: 6.4, drift: '42px', sway: '26px', rotate: '-240deg', opacity: 0.58, tone: '#FCF9F3' },
  { id: 6, left: '53%', size: 12, duration: 17.8, delay: -7.8, swayDuration: 5.0, drift: '-46px', sway: '19px', rotate: '250deg', opacity: 0.6, tone: '#E8C7C5' },
  { id: 7, left: '62%', size: 15, duration: 14.9, delay: -1.5, swayDuration: 5.9, drift: '38px', sway: '22px', rotate: '-210deg', opacity: 0.54, tone: '#FCF9F3' },
  { id: 8, left: '71%', size: 11, duration: 20.4, delay: -14.0, swayDuration: 6.6, drift: '-30px', sway: '15px', rotate: '195deg', opacity: 0.52, tone: '#D7B98E' },
  { id: 9, left: '79%', size: 17, duration: 15.8, delay: -6.3, swayDuration: 4.9, drift: '48px', sway: '25px', rotate: '270deg', opacity: 0.64, tone: '#E8C7C5' },
  { id: 10, left: '87%', size: 12, duration: 18.6, delay: -10.5, swayDuration: 5.5, drift: '-40px', sway: '18px', rotate: '-225deg', opacity: 0.56, tone: '#FCF9F3' },
  { id: 11, left: '93%', size: 14, duration: 16.8, delay: -3.6, swayDuration: 6.0, drift: '28px', sway: '21px', rotate: '235deg', opacity: 0.58, tone: '#E8C7C5' },
  { id: 12, left: '47%', size: 10, duration: 21.0, delay: -15.2, swayDuration: 6.8, drift: '32px', sway: '14px', rotate: '180deg', opacity: 0.44, tone: '#E8C7C5' },
];

export default function FlowerAnimation({ className = '', density = 'hero' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  const visiblePetals = density === 'subtle' ? PETALS.slice(0, 5) : PETALS;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {visiblePetals.map((petal) => (
        <span
          key={petal.id}
          className="petal-falling absolute -top-6 block"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.25}px`,
            '--petal-duration': `${petal.duration}s`,
            '--petal-delay': `${petal.delay}s`,
            '--sway-duration': `${petal.swayDuration}s`,
            '--petal-drift': petal.drift,
            '--petal-sway': petal.sway,
            '--petal-rotate': petal.rotate,
            '--petal-opacity': petal.opacity,
          }}
        >
          <svg
            viewBox="0 0 24 30"
            fill="none"
            className="h-full w-full drop-shadow-[0_2px_4px_rgba(41,38,36,0.18)]"
          >
            <path
              d="M12 1C17.5 6.2 21.5 13 20.5 20.2C19.7 25.6 15.8 29 12 29C8.2 29 4.3 25.6 3.5 20.2C2.5 13 6.5 6.2 12 1Z"
              fill={petal.tone}
              fillOpacity="0.92"
            />
            <path
              d="M12 6C12.3 13 12.2 20 12 27"
              stroke="#722F3D"
              strokeOpacity="0.18"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function FloralCornerAccent({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M16 98C34 74 58 50 96 24"
        stroke="#D7B98E"
        strokeWidth="1.2"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M44 68C40 54 48 42 60 39C62 52 56 64 44 68Z"
        fill="#E8C7C5"
        fillOpacity="0.32"
        stroke="#D7B98E"
        strokeOpacity="0.55"
      />
      <path
        d="M66 49C74 36 88 33 98 39C92 50 79 55 66 49Z"
        fill="#A9B9A5"
        fillOpacity="0.28"
        stroke="#A9B9A5"
        strokeOpacity="0.55"
      />
      <circle cx="98" cy="22" r="3" fill="#D7B98E" fillOpacity="0.65" />
    </svg>
  );
}
