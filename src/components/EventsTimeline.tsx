import { CalendarPlus, MapPin } from 'lucide-react';
import { WEDDING_DATA, WeddingEvent } from '../data/wedding';
import { buildIcsContent } from '../utils/weddingHelpers';
import { DiamondFlourish } from './OrnamentalDividers';
import { Reveal } from './Reveal';

function downloadEventIcs(event: WeddingEvent) {
  const ics = buildIcsContent({
    id: event.id,
    title: `${WEDDING_DATA.bride.firstName} & ${WEDDING_DATA.groom.firstName} — ${event.title}`,
    description: `${event.description} Dress code: ${event.dressCode}.`,
    location: `${event.venueName}, ${event.venueAddress}`,
    startIso: event.startIso,
    endIso: event.endIso,
  });
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `shrestha-harsh-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventsTimeline() {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="parchment-grain scroll-mt-16 border-t border-[#DFD0B6] px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal variant="up" className="text-center">
          <p className="font-sans text-xs font-medium tracking-[0.24em] uppercase text-[#875D16]">
            Two Days of Celebration
          </p>
          <h2
            id="events-heading"
            className="mt-2 font-serif text-4xl font-medium text-[#2A1C16] sm:text-5xl"
          >
            The Wedding Festivities
          </h2>
          <div className="mt-4">
            <DiamondFlourish />
          </div>
        </Reveal>

        {/* Vertical Lotus Axis Timeline */}
        <div className="relative mt-14">
          <div
            className="absolute top-6 bottom-6 left-5 w-px bg-gradient-to-b from-transparent via-[#B88735]/55 to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {WEDDING_DATA.events.map((event, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={event.id}
                  className="relative grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Lotus Node on Timeline Axis */}
                  <div
                    className="absolute top-7 left-5 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#B88735] bg-[#FAF5EB] text-[#875D16] md:left-1/2"
                    aria-hidden="true"
                  >
                    <span className="font-serif text-xs font-semibold">{event.order}</span>
                  </div>

                  {/* Card Container alternating left/right on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                    }`}
                  >
                    <Reveal variant={isLeft ? 'left' : 'right'} delayMs={idx * 140}>
                      <div className="border border-[#D8C39E] bg-[#FFFDF9] p-7 shadow-[0_12px_36px_rgba(74,14,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(74,14,23,0.12)] sm:p-8">
                        <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#875D16]">
                          {event.subtitle}
                        </p>
                        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#2A1C16] sm:text-4xl">
                          {event.title}
                        </h3>

                        <p className="mt-3 font-sans text-sm font-medium text-[#7A1B26] tabular-nums">
                          {event.dayLabel}, {event.dateDisplay}
                          <span className="mx-2 text-[#B88735]" aria-hidden="true">·</span>
                          {event.timeDisplay}
                        </p>

                        <p className="mt-4 font-sans text-sm leading-relaxed text-[#634D42]">
                          {event.description}
                        </p>

                        <div
                          className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EAE0CE] pt-4 text-xs font-sans text-[#634D42] ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 font-medium">
                            <span
                              className="inline-block h-2.5 w-2.5 border border-black/10"
                              style={{ backgroundColor: event.dressCodeSwatch }}
                              aria-hidden="true"
                            />
                            <span style={{ color: event.dressCodeTextColor }}>
                              Dress Code: {event.dressCode}
                            </span>
                          </span>
                          <span aria-hidden="true" className="text-[#C8B28B]">·</span>
                          <span>{event.venueName}, Kaimganj</span>
                        </div>

                        <div
                          className={`mt-6 flex flex-wrap items-center gap-4 ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => downloadEventIcs(event)}
                            className="inline-flex min-h-[40px] items-center gap-2 border border-[#B88735]/60 bg-transparent px-4 py-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#7A1B26] transition-colors duration-200 hover:border-[#7A1B26] hover:bg-[#7A1B26] hover:text-[#FAF5EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#875D16]"
                          >
                            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                            Add to Calendar
                          </button>
                          <a
                            href="#venue"
                            className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-medium tracking-[0.1em] uppercase text-[#634D42] underline-offset-4 transition-colors hover:text-[#7A1B26] hover:underline"
                          >
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            Venue Map
                          </a>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
