/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AmbientPetals } from './components/AmbientPetals';
import { BackgroundMusic, BackgroundMusicHandle } from './components/BackgroundMusic';
import { CountdownSection } from './components/CountdownSection';
import { EventsTimeline } from './components/EventsTimeline';
import { DiamondFlourish, LotusDivider, TrishulEmblem } from './components/OrnamentalDividers';
import { Reveal } from './components/Reveal';
import { ScratchSaveTheDate } from './components/ScratchSaveTheDate';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { TempleGate } from './components/TempleGate';
import { VenueSection } from './components/VenueSection';
import { ASSETS, WEDDING_DATA } from './data/wedding';
import { shouldAutoOpen } from './utils/weddingHelpers';

export default function App() {
  const autoStart = shouldAutoOpen(window.location.search);
  const [gateOpen, setGateOpen] = useState(autoStart);
  const [portalEntered, setPortalEntered] = useState(autoStart);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [ganeshFailed, setGaneshFailed] = useState(false);
  const [heroParallaxY, setHeroParallaxY] = useState(0);
  const musicRef = useRef<BackgroundMusicHandle | null>(null);

  useEffect(() => {
    if (!gateOpen) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const y = Math.min(84, Math.max(0, window.scrollY * 0.16));
      setHeroParallaxY(y);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [gateOpen]);

  const handleReplayGate = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPortalEntered(false);
    setGateOpen(false);
  };

  const handleStartOpening = () => {
    // Begin music immediately on user click & pull main sanctuary forward through the gate
    musicRef.current?.playFromStart();
    window.setTimeout(() => {
      setPortalEntered(true);
    }, 350);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF5EB] text-[#2A1C16]">
      <TempleGate
        isOpen={gateOpen}
        onOpen={() => {
          setPortalEntered(true);
          setGateOpen(true);
        }}
        onStartOpening={handleStartOpening}
      />

      {/* Ambient Floating Rose, Marigold & Golden Ember Petals */}
      <AmbientPetals active={gateOpen} />

      {/* Background Wedding Music Player (YouTube M-dsSdYJ-cw from 1:02) */}
      <BackgroundMusic ref={musicRef} />

      {/* Portal Stage: glides forward from inside the gate as doors swing slowly open */}
      <div
        className={`portal-stage ${
          portalEntered ? 'portal-stage-entered' : 'portal-stage-waiting'
        }`}
      >
        {/* Clean 3-Zone Top Navigation Bar with Golden Scroll Thread */}
        <header className="sticky top-0 z-30 border-b border-[#DFD0B6]/80 bg-[#FAF5EB]/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
            <a
              href="#invitation"
              className="font-serif text-xl font-semibold italic tracking-wide text-[#4A0E17] whitespace-nowrap shrink-0"
            >
              {WEDDING_DATA.bride.firstName} &amp; {WEDDING_DATA.groom.firstName}
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#634D42] md:flex"
            >
              <a
                href="#invitation"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#7A1B26]"
              >
                Invitation
              </a>
              <a
                href="#couple"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#7A1B26]"
              >
                Couple
              </a>
              <a
                href="#events"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#7A1B26]"
              >
                Events
              </a>
              <a
                href="#venue"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#7A1B26]"
              >
                Venue
              </a>
            </nav>

            <button
              type="button"
              onClick={handleReplayGate}
              className="whitespace-nowrap shrink-0 border border-[#B88735]/70 px-4 py-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#4A0E17] transition-colors duration-200 hover:border-[#7A1B26] hover:bg-[#7A1B26] hover:text-[#FAF5EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#875D16]"
            >
              Replay Gate
            </button>
          </div>
          <ScrollProgressBar />
        </header>

        <main>
          {/* Full-Page Landing Hero: Lord Shankar & Mata Parvati across the entire viewport */}
          <section
            id="invitation"
            aria-label="Wedding hero announcement"
            className="relative flex min-h-[calc(100svh-4rem)] w-full scroll-mt-16 flex-col justify-between overflow-hidden bg-[#24070C] lg:flex-row lg:items-center"
          >
            {/* Mobile Full-Width Shankar & Parvati Image (shows BOTH deities completely uncropped) */}
            <div className="relative h-[50svh] w-full overflow-hidden sm:h-[56svh] lg:hidden">
              {!heroImgFailed ? (
                <img
                  src={ASSETS.shivParvatiKashi}
                  alt="Lord Shiva and Goddess Parvati overlooking the illuminated Kashi ghats at dusk"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="hero-ken-burns h-full w-full object-cover object-[86%_16%] sm:object-[78%_18%]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#52111B] via-[#3A0A12] to-[#1D0408]">
                  <TrishulEmblem className="h-24 w-24 opacity-25" color="#E5C168" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#24070C] via-[#24070C]/55 to-transparent"
              />
            </div>

            {/* Desktop Full-Bleed Shankar & Parvati Background with Slow Ken Burns Auto-Animation + Scroll Parallax */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
              style={{
                transform: `translate3d(0, ${heroParallaxY}px, 0)`,
              }}
            >
              {!heroImgFailed ? (
                <img
                  src={ASSETS.shivParvatiKashi}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="hero-ken-burns h-full w-full object-cover object-[70%_24%]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#52111B] via-[#3A0A12] to-[#1D0408]">
                  <TrishulEmblem className="h-28 w-28 opacity-25" color="#E5C168" />
                </div>
              )}
            </div>

            {/* Subtle drifting golden sunbeams */}
            <div
              aria-hidden="true"
              className="god-ray-drift pointer-events-none absolute -top-1/3 left-[18%] hidden h-[150%] w-[36%] bg-gradient-to-b from-[#FFE6A3]/25 via-[#E5C168]/10 to-transparent blur-2xl lg:block"
            />

            {/* Measured desktop contrast scrim: rich on left for legible gold-ivory typography, open on right so Shankar & Parvati shine in full glory */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1B0509]/88 via-[#26070D]/48 to-transparent lg:block"
            />

            {/* Hero Editorial Content */}
            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 pt-4 pb-24 sm:px-10 lg:py-20">
              <div className="max-w-xl text-center lg:text-left">
                <p
                  key={`inv-${gateOpen}`}
                  className="hero-rise font-serif text-base tracking-[0.22em] text-[#F4D58B] sm:text-lg"
                  style={{
                    textShadow: '0 2px 14px rgba(16, 3, 6, 0.78)',
                  }}
                >
                  {WEDDING_DATA.invocation}
                </p>

                <p
                  key={`occ-${gateOpen}`}
                  className="hero-rise mt-3 font-sans text-xs font-medium tracking-[0.3em] uppercase text-[#FAF2E1]/90"
                  style={{
                    animationDelay: '120ms',
                    textShadow: '0 2px 10px rgba(16, 3, 6, 0.72)',
                  }}
                >
                  {WEDDING_DATA.occasionTitle}
                </p>

                <h1
                  key={`title-${gateOpen}`}
                  className="hero-rise mt-4 font-serif text-5xl font-medium italic tracking-wide text-[#FFF7E6] text-balance sm:text-7xl lg:text-[88px] lg:leading-[1.03]"
                  style={{
                    animationDelay: '220ms',
                    textShadow: '0 6px 28px rgba(16, 3, 6, 0.7)',
                  }}
                >
                  <span className="gold-shimmer-text">{WEDDING_DATA.bride.firstName}</span>{' '}
                  <span className="font-normal text-[#E8C46A]">&amp;</span>{' '}
                  <span className="gold-shimmer-text">{WEDDING_DATA.groom.firstName}</span>
                </h1>

                <p
                  key={`date-${gateOpen}`}
                  className="hero-rise mt-5 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#F4E6CA] tabular-nums sm:text-sm"
                  style={{
                    animationDelay: '320ms',
                    textShadow: '0 2px 12px rgba(16, 3, 6, 0.8)',
                  }}
                >
                  {WEDDING_DATA.weddingDateDisplay}
                  <span className="mx-2.5 text-[#E5C168]" aria-hidden="true">·</span>
                  {WEDDING_DATA.venue.name}, Kaimganj
                </p>

                <p
                  key={`bless-${gateOpen}`}
                  className="hero-rise mt-4 font-serif text-lg italic tracking-wide text-[#FFF3D8]/92 sm:text-xl"
                  style={{
                    animationDelay: '420ms',
                    textShadow: '0 2px 14px rgba(16, 3, 6, 0.82)',
                  }}
                >
                  With the divine blessings of Mahadev &amp; Mata Parvati
                </p>
              </div>
            </div>

            {/* Subtle Animated Scroll Cue */}
            <a
              href="#formal-card"
              aria-label="Scroll to wedding invitation card"
              className="scroll-cue-bob absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 font-sans text-[11px] font-medium tracking-[0.24em] uppercase text-[#F6DF9C] transition-opacity hover:opacity-100 sm:flex"
            >
              <span>Scroll</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </section>

          {/* Formal English Invitation Parchment Card */}
          <section
            id="formal-card"
            aria-label="Formal wedding invitation card"
            className="parchment-grain scroll-mt-16 px-6 py-20 sm:py-24"
          >
            <Reveal variant="scale" className="mx-auto max-w-2xl">
              <div className="border border-[#C9A86A] bg-[#FFFDF9] p-3 shadow-[0_20px_56px_rgba(74,14,23,0.08)] sm:p-4">
                <div className="border border-[#DFD0B6] px-6 py-12 text-center sm:px-12 sm:py-14">
                  {!ganeshFailed ? (
                    <div className="gentle-float mx-auto h-32 w-32 overflow-hidden sm:h-36 sm:w-36">
                      <img
                        src={ASSETS.ganeshLotusEmblem}
                        alt="Lord Ganesha seated on a lotus flower"
                        referrerPolicy="no-referrer"
                        onError={() => setGaneshFailed(true)}
                        className="h-full w-full object-contain mix-blend-multiply brightness-105 contrast-105 [mask-image:radial-gradient(circle,black_52%,transparent_76%)]"
                      />
                    </div>
                  ) : (
                    <div className="mx-auto flex h-16 w-16 items-center justify-center">
                      <TrishulEmblem className="h-12 w-12" color="#7A1B26" />
                    </div>
                  )}

                  <p className="mt-2 font-serif text-sm tracking-[0.2em] text-[#7A1B26]">
                    {WEDDING_DATA.invocation}
                  </p>

                  <h2 className="mt-4 font-serif text-3xl font-medium italic text-[#2A1C16] sm:text-4xl">
                    Wedding Invitation
                  </h2>

                  <p className="mx-auto mt-5 max-w-md font-serif text-lg leading-relaxed text-[#4A382E] sm:text-xl">
                    By the infinite grace of the Almighty, on the auspicious occasion
                    of our daughter&rsquo;s wedding, we cordially invite you and your
                    family to join us in celebration.
                  </p>

                  <LotusDivider className="my-8" />

                  <div className="space-y-6">
                    <div>
                      <p className="font-serif text-3xl font-semibold text-[#4A0E17] sm:text-4xl">
                        {WEDDING_DATA.bride.fullName}
                      </p>
                      <p className="mt-1 font-sans text-xs tracking-[0.16em] uppercase text-[#875D16]">
                        {WEDDING_DATA.bride.relation}
                      </p>
                      <p className="mt-1 font-serif text-lg text-[#4A382E] sm:text-xl">
                        {WEDDING_DATA.bride.father} &amp; {WEDDING_DATA.bride.mother}
                      </p>
                    </div>

                    <p className="font-serif text-2xl italic text-[#B88735]" aria-hidden="true">
                      with
                    </p>

                    <div>
                      <p className="font-serif text-3xl font-semibold text-[#4A0E17] sm:text-4xl">
                        {WEDDING_DATA.groom.fullName}
                      </p>
                      <p className="mt-1 font-sans text-xs tracking-[0.16em] uppercase text-[#875D16]">
                        {WEDDING_DATA.groom.relation}
                      </p>
                      <p className="mt-1 font-serif text-lg text-[#4A382E] sm:text-xl">
                        {WEDDING_DATA.groom.father} &amp; {WEDDING_DATA.groom.mother}
                      </p>
                    </div>
                  </div>

                  <div className="my-7">
                    <DiamondFlourish />
                  </div>

                  <p className="mx-auto mt-6 max-w-md font-sans text-sm leading-relaxed text-[#634D42]">
                    Kindly grace the auspicious ceremonies and bless the bride and
                    groom with your gracious presence.
                  </p>

                  <div className="mt-8 border-t border-[#EAE0CE] pt-6">
                    <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-[#875D16]">
                      Venue
                    </p>
                    <p className="mt-1.5 font-serif text-2xl font-medium text-[#2A1C16]">
                      {WEDDING_DATA.venue.name}
                    </p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#634D42]">
                      {WEDDING_DATA.venue.addressLine1}, {WEDDING_DATA.venue.addressLine2}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* Live Countdown & Divine Blessing Band */}
          <CountdownSection />

          {/* Interactive Scratch-to-Reveal Save the Date */}
          <ScratchSaveTheDate />

          {/* The Bride & Groom + Families */}
          <section
            id="couple"
            aria-labelledby="couple-heading"
            className="scroll-mt-16 border-t border-[#DFD0B6] bg-[#F4EBD9] px-6 py-20 sm:py-24"
          >
            <div className="mx-auto max-w-5xl">
              <Reveal variant="up" className="text-center">
                <p className="font-sans text-xs font-medium tracking-[0.24em] uppercase text-[#875D16]">
                  With the Blessings of Our Elders
                </p>
                <h2
                  id="couple-heading"
                  className="mt-2 font-serif text-4xl font-medium text-[#2A1C16] sm:text-5xl"
                >
                  The Bride &amp; Groom
                </h2>
                <div className="mt-4">
                  <DiamondFlourish />
                </div>
              </Reveal>

              <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
                {/* Bride Arched Card */}
                <Reveal variant="left" delayMs={80}>
                  <article className="arch-frame flex h-full flex-col items-center border border-[#C9A86A] bg-[#FFFDF9] px-8 pt-14 pb-10 text-center shadow-[0_14px_40px_rgba(74,14,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(74,14,23,0.12)]">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A86A] bg-[#FAF5EB] font-serif text-2xl font-semibold text-[#7A1B26]">
                      S
                    </span>
                    <p className="mt-5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#875D16]">
                      {WEDDING_DATA.bride.role}
                    </p>
                    <h3 className="mt-2 font-serif text-4xl font-medium italic text-[#3D0D15]">
                      {WEDDING_DATA.bride.fullName}
                    </h3>
                    <LotusDivider className="my-5" />
                    <p className="font-sans text-xs tracking-[0.14em] uppercase text-[#634D42]">
                      {WEDDING_DATA.bride.relation}
                    </p>
                    <p className="mt-2 font-serif text-xl text-[#2A1C16]">
                      {WEDDING_DATA.bride.father}
                    </p>
                    <p className="font-serif text-xl text-[#2A1C16]">
                      &amp; {WEDDING_DATA.bride.mother}
                    </p>
                  </article>
                </Reveal>

                {/* Groom Arched Card */}
                <Reveal variant="right" delayMs={180}>
                  <article className="arch-frame flex h-full flex-col items-center border border-[#C9A86A] bg-[#FFFDF9] px-8 pt-14 pb-10 text-center shadow-[0_14px_40px_rgba(74,14,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(74,14,23,0.12)]">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A86A] bg-[#FAF5EB] font-serif text-2xl font-semibold text-[#7A1B26]">
                      H
                    </span>
                    <p className="mt-5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#875D16]">
                      {WEDDING_DATA.groom.role}
                    </p>
                    <h3 className="mt-2 font-serif text-4xl font-medium italic text-[#3D0D15]">
                      {WEDDING_DATA.groom.fullName}
                    </h3>
                    <LotusDivider className="my-5" />
                    <p className="font-sans text-xs tracking-[0.14em] uppercase text-[#634D42]">
                      {WEDDING_DATA.groom.relation}
                    </p>
                    <p className="mt-2 font-serif text-xl text-[#2A1C16]">
                      {WEDDING_DATA.groom.father}
                    </p>
                    <p className="font-serif text-xl text-[#2A1C16]">
                      &amp; {WEDDING_DATA.groom.mother}
                    </p>
                  </article>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Events Timeline: Haldi & Wedding */}
          <EventsTimeline />

          {/* Venue & Directions */}
          <VenueSection />
        </main>

        {/* Mangalam Shloka Finale Footer */}
        <footer className="maroon-sanctum border-t border-[#E5C168]/30 px-6 py-20 text-center text-[#FAF5EB]">
          <Reveal variant="up" className="mx-auto max-w-3xl">
            <div className="gentle-float flex justify-center">
              <TrishulEmblem className="h-10 w-10" color="#E5C168" />
            </div>

            <p className="mt-6 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#E5C168]">
              Mangalam Shloka
            </p>

            <blockquote className="mt-5 space-y-1 font-serif text-2xl italic leading-relaxed text-[#FFF7E6] sm:text-3xl">
              {WEDDING_DATA.shloka.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>

            <p className="mx-auto mt-5 max-w-xl font-sans text-sm leading-relaxed text-[#FAF5EB]/80">
              {WEDDING_DATA.shloka.meaning}
            </p>

            <LotusDivider tone="light" className="my-10" />

            <p className="font-serif text-3xl italic text-[#FFF7E6]">
              {WEDDING_DATA.bride.firstName} &amp; {WEDDING_DATA.groom.firstName}
            </p>
            <p className="mt-2 font-sans text-xs tracking-[0.16em] uppercase text-[#E5C168]/90">
              1–2 February 2027 · Mangalam Palace, Kaimganj
            </p>

            <p className="mt-8 font-sans text-xs text-[#FAF5EB]/60">
              Warm regards from the Gangwar Family
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleReplayGate}
                className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#E5C168] underline-offset-4 transition-opacity hover:underline"
              >
                Open Temple Gate Again
              </button>
            </div>
          </Reveal>
        </footer>
      </div>
    </div>
  );
}
