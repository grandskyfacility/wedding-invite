import { CalendarPlus, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from '../data/wedding';
import { buildIcsContent, getScratchCoverage } from '../utils/weddingHelpers';
import { DiamondFlourish } from './OrnamentalDividers';
import { Reveal } from './Reveal';

function downloadWeddingIcs() {
  const mainEvent = WEDDING_DATA.events[1];
  const ics = buildIcsContent({
    id: mainEvent.id,
    title: `${WEDDING_DATA.bride.firstName} & ${WEDDING_DATA.groom.firstName} — ${mainEvent.title}`,
    description: `${mainEvent.description} Dress code: ${mainEvent.dressCode}.`,
    location: WEDDING_DATA.venue.fullAddress,
    startIso: mainEvent.startIso,
    endIso: mainEvent.endIso,
  });

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'shrestha-harsh-wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ScratchSaveTheDate() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const { width, height } = canvas;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#B9872C');
    grad.addColorStop(0.28, '#E6C675');
    grad.addColorStop(0.55, '#C49134');
    grad.addColorStop(0.82, '#F0D58D');
    grad.addColorStop(1, '#A67521');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle engraved geometric border and texture
    ctx.strokeStyle = 'rgba(74, 14, 23, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    ctx.fillStyle = 'rgba(255, 250, 235, 0.14)';
    for (let x = 28; x < width - 24; x += 26) {
      for (let y = 28; y < height - 24; y += 26) {
        ctx.beginPath();
        ctx.moveTo(x, y - 4);
        ctx.lineTo(x + 4, y);
        ctx.lineTo(x, y + 4);
        ctx.lineTo(x - 4, y);
        ctx.closePath();
        ctx.fill();
      }
    }

    ctx.fillStyle = '#4A0E17';
    ctx.font = '600 18px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch gently to reveal the date', width / 2, height / 2 - 6);
    ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(74, 14, 23, 0.78)';
    ctx.fillText('SHRESTHA & HARSH', width / 2, height / 2 + 18);
  }, []);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      if (getScratchCoverage(data) >= 0.38) {
        setIsRevealed(true);
      }
    }
  };

  return (
    <section
      aria-label="Save the date scratch card"
      className="parchment-grain px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Reveal variant="up">
          <p className="font-sans text-xs font-medium tracking-[0.24em] uppercase text-[#875D16]">
            Mark Your Calendar
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium text-[#2A1C16] sm:text-5xl">
            Save the Date
          </h2>
          <div className="mt-4">
            <DiamondFlourish />
          </div>
          <p className="mt-4 font-sans text-sm text-[#634D42]">
            {isRevealed
              ? 'We look forward to welcoming you at Mangalam Palace.'
              : 'Scratch the golden foil card below or tap Reveal Date.'}
          </p>
        </Reveal>

        {/* Scratch Card Frame */}
        <Reveal variant="scale" delayMs={120}>
          <div
            className="relative mx-auto mt-8 h-[210px] w-full max-w-[440px] overflow-hidden border border-[#C9A86A] bg-[#FFFDF9] shadow-[0_18px_50px_rgba(74,14,23,0.1)] transition-transform duration-300 hover:-translate-y-1"
            data-testid="save-the-date-card"
            data-revealed={isRevealed ? 'true' : 'false'}
          >
            {/* Revealed Content */}
            <div className="absolute inset-[10px] flex flex-col items-center justify-center border border-[#E5D3B3] px-6 text-center">
              <p className="font-serif text-sm italic text-[#7A1B26]">
                We are getting married!
              </p>
              <p className="mt-2 font-serif text-4xl font-semibold text-[#2A1C16] tabular-nums sm:text-[42px]">
                {WEDDING_DATA.weddingDateDisplay}
              </p>
              <p className="mt-2 font-sans text-xs tracking-[0.14em] uppercase text-[#634D42]">
                {WEDDING_DATA.weddingDayDisplay} · {WEDDING_DATA.weddingTimeDisplay}
              </p>
              <p className="mt-1 font-sans text-xs text-[#875D16]">
                {WEDDING_DATA.venue.name}, Kaimganj
              </p>
            </div>

            {/* Interactive Gold Foil Layer */}
            <canvas
              ref={canvasRef}
              width={440}
              height={210}
              onPointerDown={(e) => {
                isDrawingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDrawingRef.current) {
                  return;
                }
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDrawingRef.current = false;
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
              }}
              aria-label="Gold foil scratch surface"
              className={`absolute inset-0 h-full w-full cursor-crosshair touch-none transition-opacity duration-500 ${
                isRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            />
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            {!isRevealed ? (
              <button
                type="button"
                onClick={() => setIsRevealed(true)}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#7A1B26] bg-[#7A1B26] px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF5EB] transition-colors duration-200 hover:bg-[#5E131C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#875D16] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5EB]"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Reveal Date
              </button>
            ) : (
              <button
                type="button"
                onClick={downloadWeddingIcs}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#7A1B26] bg-[#7A1B26] px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF5EB] transition-colors duration-200 hover:bg-[#5E131C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#875D16] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5EB]"
              >
                <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Wedding to Calendar
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
