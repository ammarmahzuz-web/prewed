import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayClass?: string;
}

/**
 * Lightweight scroll-reveal wrapper using compositor-only transform & opacity.
 * Content remains visible when reduced motion is enabled or after a short safety fallback.
 */
export function Reveal({ children, className = '', delayClass = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '90px 0px', threshold: 0.04 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${delayClass} ${
        visible ? 'opacity-100' : 'translate-y-5 opacity-0 will-change-[opacity,transform]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
