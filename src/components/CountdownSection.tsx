import { useEffect, useState } from 'react';
import { WEDDING_DATA } from '../data/wedding';
import { formatPad, getCountdown } from '../utils/weddingHelpers';
import { LotusDivider } from './OrnamentalDividers';
import { Reveal } from './Reveal';

export function CountdownSection() {
  const [countdown, setCountdown] = useState(() =>
    getCountdown(WEDDING_DATA.weddingDateIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(WEDDING_DATA.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: formatPad(countdown.days) },
    { label: 'Hours', value: formatPad(countdown.hours) },
    { label: 'Minutes', value: formatPad(countdown.minutes) },
    { label: 'Seconds', value: formatPad(countdown.seconds) },
  ];

  return (
    <section
      aria-label="Wedding countdown and blessings"
      className="maroon-sanctum relative w-full border-y border-[#E5C168]/25 px-6 py-20 text-[#FAF5EB] sm:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <Reveal variant="up">
          <p className="font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#E5C168]">
            Together with their families
          </p>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-2xl leading-relaxed text-[#FFF7E8] sm:text-3xl">
            request the honour of your presence to celebrate the union of two souls
            with the blessings of Mahadev and Mata Parvati.
          </p>
        </Reveal>

        <Reveal variant="fade" delayMs={120}>
          <LotusDivider tone="light" className="my-10" />
        </Reveal>

        <Reveal variant="up" delayMs={180}>
          <p className="font-sans text-xs font-medium tracking-[0.24em] uppercase text-[#E5C168]/90">
            {countdown.isPast ? 'The auspicious day has arrived' : 'Counting the moments'}
          </p>

          <div
            className="mx-auto mt-7 grid max-w-2xl grid-cols-4 gap-3 border-y border-[#E5C168]/25 py-8 sm:gap-6"
            data-testid="countdown-timer"
          >
            {units.map((unit) => (
              <div key={unit.label} className="flex flex-col items-center">
                <span className="font-serif text-4xl font-medium tracking-tight text-[#FFF7E6] tabular-nums sm:text-6xl">
                  {unit.value}
                </span>
                <span className="mt-2 font-sans text-xs tracking-[0.18em] uppercase text-[#E5C168]/85">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 font-sans text-xs tracking-[0.14em] text-[#FAF5EB]/75">
            {WEDDING_DATA.weddingDayDisplay}, {WEDDING_DATA.weddingDateDisplay} · {WEDDING_DATA.weddingTimeDisplay}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
