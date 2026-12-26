import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, WEDDING_DATA } from '../data/wedding';
import { DiamondFlourish } from './OrnamentalDividers';
import { Reveal } from './Reveal';

export function VenueSection() {
  const [copied, setCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_DATA.venue.fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="scroll-mt-16 border-t border-[#DFD0B6] bg-[#F4EBD9] px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal variant="up" className="text-center">
          <p className="font-sans text-xs font-medium tracking-[0.24em] uppercase text-[#875D16]">
            Where Hearts Unite
          </p>
          <h2
            id="venue-heading"
            className="mt-2 font-serif text-4xl font-medium text-[#2A1C16] sm:text-5xl"
          >
            The Wedding Venue
          </h2>
          <div className="mt-4">
            <DiamondFlourish />
          </div>
        </Reveal>

        <Reveal variant="scale" delayMs={120}>
          <div className="group mt-12 grid grid-cols-1 items-stretch overflow-hidden border border-[#D8C39E] bg-[#FFFDF9] shadow-[0_16px_48px_rgba(74,14,23,0.08)] lg:grid-cols-12">
            {/* Architectural Palace Photograph */}
            <div className="relative min-h-[280px] overflow-hidden bg-[#4A0E17] lg:col-span-6 lg:min-h-full">
              {!imageFailed ? (
                <img
                  src={ASSETS.weddingPalaceCourtyard}
                  alt="Grand Indian wedding palace courtyard illuminated at dusk"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035] lg:h-full"
                />
              ) : (
              <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#5A141E] to-[#2C080D] p-8 text-center text-[#FAF5EB]">
                <MapPin className="h-8 w-8 text-[#E5C168]" aria-hidden="true" />
                <p className="mt-3 font-serif text-2xl">{WEDDING_DATA.venue.name}</p>
                <p className="mt-1 font-sans text-xs text-[#E5C168]">Kaimganj, Uttar Pradesh</p>
              </div>
            )}
          </div>

          {/* Venue Details */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6">
            <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#7A1B26]">
              Haldi &amp; Wedding Ceremony
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#2A1C16] sm:text-4xl">
              {WEDDING_DATA.venue.name}
            </h3>

            <div className="mt-6 space-y-1 border-y border-[#EAE0CE] py-5 font-sans text-sm leading-relaxed text-[#4E3B31]">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#875D16]">
                Address
              </p>
              <p className="pt-1 font-medium text-[#2A1C16]">
                {WEDDING_DATA.venue.addressLine1}
              </p>
              <p>{WEDDING_DATA.venue.addressLine2}</p>
            </div>

            <dl className="mt-5 space-y-2 font-sans text-sm text-[#634D42]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#875D16]">Haldi</dt>
                <dd className="text-right font-medium text-[#2A1C16] tabular-nums">
                  1 Feb 2027 · 11:00 AM
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#875D16]">Wedding</dt>
                <dd className="text-right font-medium text-[#2A1C16] tabular-nums">
                  2 Feb 2027 · 5:00 PM
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={WEDDING_DATA.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#7A1B26] bg-[#7A1B26] px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF5EB] transition-colors duration-200 hover:bg-[#5B131C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#875D16]"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#B88735]/70 bg-transparent px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#634D42] transition-colors duration-200 hover:border-[#7A1B26] hover:text-[#7A1B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#875D16]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2E6B3E]" aria-hidden="true" />
                    Address Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Address
                  </>
                )}
              </button>
            </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
