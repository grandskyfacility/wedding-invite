import { ReactNode, useEffect, useRef, useState } from 'react';

export type RevealVariant = 'up' | 'scale' | 'left' | 'right' | 'fade';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (isVisible || !ref.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  const variantClass = `reveal-${variant}`;

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-base ${variantClass} ${
        isVisible ? 'reveal-visible' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
