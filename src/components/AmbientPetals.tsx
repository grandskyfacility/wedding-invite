import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  kind: 'rose' | 'marigold' | 'gold';
}

function createParticle(width: number, height: number, randomY: boolean): Particle {
  const roll = Math.random();
  const kind: Particle['kind'] =
    roll < 0.42 ? 'rose' : roll < 0.72 ? 'marigold' : 'gold';

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20 - Math.random() * 40,
    size: kind === 'gold' ? 2 + Math.random() * 2.2 : 5 + Math.random() * 5.5,
    speedY: kind === 'gold' ? 0.25 + Math.random() * 0.35 : 0.45 + Math.random() * 0.65,
    driftPhase: Math.random() * Math.PI * 2,
    driftAmp: 0.4 + Math.random() * 0.9,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.025,
    opacity: kind === 'gold' ? 0.4 + Math.random() * 0.4 : 0.35 + Math.random() * 0.32,
    kind,
  };
}

export function AmbientPetals({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 640 ? 12 : 22;
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(width, height, true)
    );

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += Math.sin(tick + p.driftPhase) * p.driftAmp;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 30) {
          particles[i] = createParticle(width, height, false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;

        if (p.kind === 'gold') {
          ctx.fillStyle = '#E5C168';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.kind === 'rose' ? '#C95B7B' : '#DF9A36';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
