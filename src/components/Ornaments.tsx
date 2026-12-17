import { useState } from 'react';
import { Flower2 } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

const BAROQUE_ARCH_PATH =
  'M 0.50,0.005 C 0.59,0.005 0.635,0.052 0.72,0.068 L 0.90,0.068 C 0.90,0.112 0.94,0.142 0.995,0.142 L 0.995,0.858 C 0.94,0.858 0.90,0.888 0.90,0.932 L 0.72,0.932 C 0.635,0.948 0.59,0.995 0.50,0.995 C 0.41,0.995 0.365,0.948 0.28,0.932 L 0.10,0.932 C 0.10,0.888 0.06,0.858 0.005,0.858 L 0.005,0.142 C 0.06,0.142 0.10,0.112 0.10,0.068 L 0.28,0.068 C 0.365,0.052 0.41,0.005 0.50,0.005 Z';

export function SharedSvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="baroque-arch-clip" clipPathUnits="objectBoundingBox">
          <path d={BAROQUE_ARCH_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  decoding = 'async',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-b from-[#F5E7E4] to-[#EBD6D2] px-4 text-center text-[#7F6066] ${className}`}
      >
        <Flower2 className="mb-2 h-6 w-6 stroke-[1.4] text-[#B8926A]" aria-hidden="true" />
        <span className="text-xs italic">{fallbackLabel ?? WEDDING_DATA.coupleShort}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding={decoding}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface PalaceFloralVignetteProps {
  className?: string;
  imageClassName?: string;
}

export function PalaceFloralVignette({
  className = '',
  imageClassName = '',
}: PalaceFloralVignetteProps) {
  return (
    <div
      className={`pointer-events-none select-none mix-blend-multiply ${className}`}
      aria-hidden="true"
    >
      <img
        src={WEDDING_DATA.assets.palaceFloralVignette}
        alt=""
        referrerPolicy="no-referrer"
        decoding="async"
        className={`block h-auto w-full object-contain brightness-[1.03] contrast-[1.03] ${imageClassName}`}
      />
    </div>
  );
}

interface RoseGarlandTrimProps {
  className?: string;
  flipped?: boolean;
  opacityClass?: string;
}

/**
 * Renders the transparent-background watercolor rose & eucalyptus garland PNG
 * cleanly over photos, blush paper, or 3D door frames with no blend-mode box artifacts.
 */
export function RoseGarlandTrim({
  className = '',
  flipped = false,
  opacityClass = 'opacity-100',
}: RoseGarlandTrimProps) {
  return (
    <div
      className={`pointer-events-none select-none ${flipped ? '-scale-y-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <img
        src={WEDDING_DATA.assets.roseGarland}
        alt=""
        referrerPolicy="no-referrer"
        decoding="async"
        className={`block h-auto w-full object-contain ${opacityClass}`}
      />
    </div>
  );
}

interface ScallopedPortraitFrameProps {
  src: string;
  alt: string;
  imageClassName?: string;
  sizeClassName?: string;
  showRoses?: boolean;
}

export function ScallopedPortraitFrame({
  src,
  alt,
  imageClassName = 'object-top',
  sizeClassName = 'w-[244px] sm:w-[272px]',
  showRoses = true,
}: ScallopedPortraitFrameProps) {
  return (
    <div className={`relative mx-auto ${sizeClassName}`}>
      {/* Outer offset champagne-gold baroque silhouette */}
      <div className="relative aspect-[240/308] w-full">
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] overflow-visible"
        >
          <path
            d={BAROQUE_ARCH_PATH}
            fill="none"
            stroke="#DFC5BC"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Clipped portrait */}
        <div className="h-full w-full overflow-hidden bg-[#F2E2DF] [clip-path:url(#baroque-arch-clip)]">
          <SafeImage
            src={src}
            alt={alt}
            className={`h-full w-full object-cover transition-transform duration-700 ${imageClassName}`}
          />
        </div>

        {/* Crisp double hairline border tracing the exact clipped contour */}
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <path
            d={BAROQUE_ARCH_PATH}
            fill="none"
            stroke="#C3988C"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Sweeping watercolor rose & eucalyptus garland cradling the bottom curve */}
      {showRoses && (
        <RoseGarlandTrim className="absolute -bottom-8 -left-10 -right-10 sm:-bottom-9 sm:-left-12 sm:-right-12" />
      )}
    </div>
  );
}

interface OrnamentalDividerProps {
  className?: string;
  compact?: boolean;
}

export function OrnamentalDivider({ className = '', compact = false }: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${compact ? 'my-3' : 'my-5'} ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px bg-gradient-to-r from-transparent to-[#CFAFA6] ${compact ? 'w-10' : 'w-16'}`} />
      <svg width="22" height="12" viewBox="0 0 22 12" fill="none" className="text-[#B8926A] shrink-0">
        <path
          d="M11 1L14.2 6L11 11L7.8 6L11 1Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="#F4E3DF"
        />
        <path d="M1 6C3.6 6 5.2 4.4 6.5 6C5.2 7.6 3.6 6 1 6Z" fill="currentColor" fillOpacity="0.65" />
        <path d="M21 6C18.4 6 16.8 4.4 15.5 6C16.8 7.6 18.4 6 21 6Z" fill="currentColor" fillOpacity="0.65" />
      </svg>
      <span className={`h-px bg-gradient-to-l from-transparent to-[#CFAFA6] ${compact ? 'w-10' : 'w-16'}`} />
    </div>
  );
}

export function FloralRibbonBand({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative my-2 flex h-7 w-full items-center justify-center overflow-hidden bg-gradient-to-r from-[#F3E2DE] via-[#ECD2CC] to-[#F3E2DE] border-y border-[#D8B9B0] ${className}`}
      aria-hidden="true"
    >
      <div className="h-[19px] w-full border-y border-[#E5CBC4]/90 bg-[repeating-linear-gradient(45deg,rgba(184,146,106,0.11)_0px,rgba(184,146,106,0.11)_1px,transparent_1px,transparent_10px),repeating-linear-gradient(-45deg,rgba(159,71,89,0.08)_0px,rgba(159,71,89,0.08)_1px,transparent_1px,transparent_10px)]" />
      <span className="absolute h-2.5 w-2.5 rotate-45 border border-[#B8926A] bg-[#FCF8F7]" />
    </div>
  );
}

export function FloralCrest({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      className={`mx-auto h-14 w-24 select-none ${className}`}
      aria-hidden="true"
    >
      {/* Sage eucalyptus leaves */}
      <ellipse cx="32" cy="40" rx="14" ry="5.5" transform="rotate(-24 32 40)" fill="#B4C4B6" />
      <ellipse cx="88" cy="40" rx="14" ry="5.5" transform="rotate(24 88 40)" fill="#B4C4B6" />
      <ellipse cx="44" cy="24" rx="11" ry="4.5" transform="rotate(-52 44 24)" fill="#C6D3C5" />
      <ellipse cx="76" cy="24" rx="11" ry="4.5" transform="rotate(52 76 24)" fill="#C6D3C5" />
      <ellipse cx="26" cy="52" rx="9" ry="3.8" transform="rotate(14 26 52)" fill="#CBD6C8" />
      <ellipse cx="94" cy="52" rx="9" ry="3.8" transform="rotate(-14 94 52)" fill="#CBD6C8" />
      {/* Side peach & ivory roses */}
      <circle cx="40" cy="44" r="10.5" fill="#F0C7B5" />
      <circle cx="40" cy="44" r="6.8" fill="#E6AE9A" />
      <circle cx="40" cy="44" r="3.4" fill="#D58E7A" />
      <circle cx="80" cy="44" r="10.5" fill="#F3E5D8" />
      <circle cx="80" cy="44" r="6.8" fill="#E8D1BE" />
      <circle cx="80" cy="44" r="3.4" fill="#D4B299" />
      {/* Tiny top buds */}
      <circle cx="52" cy="24" r="5" fill="#E8B8BC" />
      <circle cx="68" cy="24" r="5" fill="#F2CFC0" />
      <circle cx="60" cy="18" r="4" fill="#B8926A" fillOpacity="0.65" />
      {/* Center dusty-rose focal blossom */}
      <circle cx="60" cy="39" r="13.5" fill="#D898A2" />
      <circle cx="60" cy="39" r="9.4" fill="#C47483" />
      <circle cx="60" cy="39" r="5.4" fill="#A95566" />
      <path
        d="M57.5 38.5C58.2 36.6 61.5 36.4 62.2 38.4C62.8 40.2 60.5 41.8 59 40.9"
        stroke="#F6DDE0"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ButterflySvg({
  className = '',
  primary = '#C7828D',
  secondary = '#F1CBBF',
}: {
  className?: string;
  primary?: string;
  secondary?: string;
}) {
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
      <g className="animate-wing">
        <path
          d="M19 15C14 5 3 2 2 10C1 16 8 18 16 17C10 19 6 25 11 28C15 30 18.5 24 19.5 19Z"
          fill={primary}
          fillOpacity="0.88"
        />
        <path
          d="M21 15C26 5 37 2 38 10C39 16 32 18 24 17C30 19 34 25 29 28C25 30 21.5 24 20.5 19Z"
          fill={primary}
          fillOpacity="0.88"
        />
        <ellipse cx="10.5" cy="11" rx="3.4" ry="2.2" transform="rotate(-22 10.5 11)" fill={secondary} />
        <ellipse cx="29.5" cy="11" rx="3.4" ry="2.2" transform="rotate(22 29.5 11)" fill={secondary} />
      </g>
      <rect x="19.1" y="9.5" width="1.8" height="12.5" rx="0.9" fill="#5A393E" />
      <path d="M19.5 10C18.4 7 16.6 5.5 15 5" stroke="#5A393E" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M20.5 10C21.6 7 23.4 5.5 25 5" stroke="#5A393E" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

export function FlutteringButterflies({ variant = 'garden' }: { variant?: 'garden' | 'hero' }) {
  if (variant === 'hero') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-soft-sway absolute left-[14%] top-[23%]">
          <ButterflySvg className="h-7 w-9 opacity-85" primary="#B46273" secondary="#F4D7CB" />
        </div>
        <div className="animate-butterfly-b absolute right-[12%] top-[42%]">
          <ButterflySvg className="h-7 w-9 opacity-85" primary="#C98F73" secondary="#F9EAE2" />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="animate-butterfly-a absolute bottom-[22%] left-[26%]">
        <ButterflySvg className="h-7 w-9" primary="#B96F7E" secondary="#F6DDD2" />
      </div>
      <div className="animate-butterfly-b absolute right-[20%] top-[24%]">
        <ButterflySvg className="h-6 w-8" primary="#CFA183" secondary="#FAF1EB" />
      </div>
      <div className="animate-soft-sway absolute left-[62%] top-[54%]">
        <ButterflySvg className="h-5 w-6 opacity-80" primary="#C98A95" secondary="#F4E3DE" />
      </div>
    </div>
  );
}
