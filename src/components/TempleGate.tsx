import { useEffect, useState } from 'react';
import { ASSETS, WEDDING_DATA } from '../data/wedding';
import { TrishulEmblem } from './OrnamentalDividers';

interface TempleGateProps {
  isOpen: boolean;
  onOpen: () => void;
  onStartOpening?: () => void;
}

export function TempleGate({ isOpen, onOpen, onStartOpening }: TempleGateProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [doorsFailed, setDoorsFailed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsOpening(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previous;
      };
    }
    return undefined;
  }, [isOpen]);

  if (isOpen) {
    return null;
  }

  const handleTrigger = () => {
    if (isOpening) {
      return;
    }
    onStartOpening?.();
    setIsOpening(true);
    // Slow ceremonial 3-second walk-through into the temple sanctum
    window.setTimeout(() => {
      onOpen();
    }, 2950);
  };

  return (
    <div
      className={`gate-overlay fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-transparent ${
        isOpening ? 'gate-open pointer-events-none opacity-0' : 'opacity-100'
      }`}
      data-testid="temple-gate"
      data-opening={isOpening ? 'true' : 'false'}
      aria-modal="true"
      role="dialog"
      aria-label="Wedding invitation entrance"
    >
      {/* Himalayan Temple Backdrop gliding forward and fading as guest steps through */}
      {!backdropFailed ? (
        <img
          src={ASSETS.templeGateBackdrop}
          alt="Himalayan temple courtyard bathed in sunrise light"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="gate-backdrop absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          className="gate-backdrop absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, #8A3F2B 0%, #4A0E17 55%, #1E0509 100%)',
          }}
        />
      )}

      {/* Measured contrast scrim */}
      <div
        className={`absolute inset-0 bg-gradient-to-b from-[#1E070B]/80 via-[#2B0A10]/25 to-[#1A060A]/82 transition-opacity duration-1000 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      />

      {/* Top Invocation & Couple Title */}
      <div className="gate-title-fade relative z-10 flex flex-col items-center px-6 pt-10 text-center sm:pt-12">
        <p className="hero-rise font-serif text-sm tracking-[0.22em] text-[#F1D58E] sm:text-base">
          || {WEDDING_DATA.occasionTitle} ||
        </p>
        <p
          className="hero-rise mt-2 font-sans text-xs tracking-[0.26em] uppercase text-[#FAF2E1]/90"
          style={{ animationDelay: '90ms' }}
        >
          The Wedding of
        </p>
        <h1
          className="hero-rise mt-1 font-serif text-5xl font-medium italic tracking-wide text-[#FFF7E6] sm:text-7xl"
          style={{
            animationDelay: '180ms',
            textShadow: '0 4px 24px rgba(18, 4, 7, 0.72)',
          }}
        >
          {WEDDING_DATA.bride.firstName} &amp; {WEDDING_DATA.groom.firstName}
        </h1>
        <p
          className="hero-rise mt-2 font-sans text-xs font-medium tracking-[0.18em] text-[#FFF5DC]"
          style={{
            animationDelay: '260ms',
            textShadow: '0 2px 12px rgba(18, 4, 7, 0.85)',
          }}
        >
          1–2 February 2027 · Mangalam Palace, Kaimganj
        </p>
      </div>

      {/* Centered Carved Double Doors Archway zooming outward for portal entry */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-6">
        <div className="gate-arch-shell gate-perspective relative flex h-[360px] w-[300px] items-center justify-center sm:h-[430px] sm:w-[370px]">
          {/* Outer gilded marble arch bezel with transparent opening so the sanctum shows right through */}
          <div className="arch-frame relative flex h-full w-full overflow-hidden border-[3px] border-[#E5C168]/90 bg-transparent shadow-[0_28px_80px_rgba(0,0,0,0.68)]">
            {/* Shankar & Parvati preview glimpsed through the parting doors */}
            <div
              className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
                isOpening ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden="true"
            >
              <img
                src={ASSETS.shivParvatiKashi}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[72%_20%] brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24070C]/30 via-transparent to-[#FFE8A3]/20" />
            </div>
            {/* Left Carved Door */}
            <div className="gate-door gate-door-left relative h-full w-1/2 overflow-hidden border-r border-[#3B210B]/70 bg-[#5C3A14]">
              {!doorsFailed ? (
                <img
                  src={ASSETS.templeGateDoors}
                  alt="Left carved golden temple door"
                  referrerPolicy="no-referrer"
                  onError={() => setDoorsFailed(true)}
                  className="pointer-events-none absolute top-0 left-0 h-full w-[200%] max-w-none object-cover object-left"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#8E6220] via-[#5C3811] to-[#2F1B07]" />
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/30"
                aria-hidden="true"
              />
            </div>

            {/* Right Carved Door */}
            <div className="gate-door gate-door-right relative h-full w-1/2 overflow-hidden border-l border-[#3B210B]/70 bg-[#5C3A14]">
              {!doorsFailed ? (
                <img
                  src={ASSETS.templeGateDoors}
                  alt="Right carved golden temple door"
                  referrerPolicy="no-referrer"
                  onError={() => setDoorsFailed(true)}
                  className="pointer-events-none absolute top-0 right-0 h-full w-[200%] max-w-none object-cover object-right"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-bl from-[#8E6220] via-[#5C3811] to-[#2F1B07]" />
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/25 via-transparent to-black/30"
                aria-hidden="true"
              />
            </div>

            {/* Interactive Trishul Seal Trigger (steady target, breathing golden halo) */}
            <button
              type="button"
              onClick={handleTrigger}
              aria-label="Open the invitation"
              className={`group absolute inset-0 z-20 flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE8A3] focus-visible:ring-inset ${
                isOpening
                  ? 'scale-125 opacity-0 transition-all duration-700 ease-out'
                  : 'opacity-100 transition-transform duration-300'
              }`}
            >
              <span className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                <span
                  aria-hidden="true"
                  className="seal-halo absolute inset-[-12px] rounded-full bg-gradient-to-br from-[#FFE8A3]/60 via-[#D8A543]/35 to-transparent blur-md"
                />
                <span className="relative flex h-full w-full items-center justify-center rounded-full border-[3px] border-[#F6DD95] bg-gradient-to-br from-[#F7E3A2] via-[#D8A543] to-[#9E6E1E] shadow-[0_12px_36px_rgba(0,0,0,0.65),inset_0_2px_8px_rgba(255,250,225,0.6)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                  <span className="flex h-[74px] w-[74px] items-center justify-center rounded-full border border-[#F6DD95]/70 bg-[#66111B] shadow-inner sm:h-[88px] sm:w-[88px]">
                    <TrishulEmblem className="h-10 w-10 sm:h-12 sm:w-12" color="#F5D689" />
                  </span>
                </span>
              </span>

              <span className="mt-5 rounded-full border border-[#E5C168]/75 bg-[#3B0911]/92 px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#FFF4DC] shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-colors duration-200 group-hover:bg-[#5B0E1A]">
                Tap to Open
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Blessing Note */}
      <div className="gate-title-fade relative z-10 px-6 pb-8 text-center">
        <p className="font-serif text-base italic tracking-wide text-[#FAF2E1]/85 sm:text-lg">
          With the blessings of Mahadev &amp; Mata Parvati
        </p>
      </div>
    </div>
  );
}
