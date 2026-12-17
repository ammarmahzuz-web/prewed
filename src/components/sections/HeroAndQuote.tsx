import { CalendarHeart, ChevronDown } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import {
  FloralCrest,
  FloralRibbonBand,
  FlutteringButterflies,
  OrnamentalDivider,
  PalaceFloralVignette,
} from '../Ornaments';
import { Reveal } from '../Reveal';

interface HeroAndQuoteProps {
  onSaveDateClick: () => void;
}

export function HeroAndQuote({ onSaveDateClick }: HeroAndQuoteProps) {
  return (
    <>
      {/* Settled Hero anchored over the sunlit golden courtyard fountain */}
      <section
        id="hero"
        aria-label="Pembuka Undangan"
        className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#FCF8F7] px-6 pb-64 pt-20 text-center sm:pb-72"
      >
        <img
          src={WEDDING_DATA.assets.heroFountain}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="sync"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom select-none"
        />

        {/* Delicate floating butterflies */}
        <FlutteringButterflies variant="hero" />

        {/* Centered romantic calligraphy title */}
        <div className="animate-hero-bloom relative z-10 flex max-w-[360px] flex-col items-center">
          <p className="text-xs font-medium tracking-[0.24em] text-[#684B50]">
            {WEDDING_DATA.eyebrow}
          </p>
          <h1 className="mt-2 font-script text-[3.5rem] leading-[1.08] font-normal text-[#472B31] text-balance sm:text-[4.2rem]">
            {WEDDING_DATA.coupleShort}
          </h1>
          <OrnamentalDivider compact className="my-3" />
          <p className="text-sm font-medium text-[#5A3D43] sm:text-base">
            {WEDDING_DATA.weddingDateLabel}
          </p>
          <p className="mt-1 text-xs italic text-[#73545A]">{WEDDING_DATA.cityLabel}</p>

          <button
            type="button"
            onClick={onSaveDateClick}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9F4759] px-7 py-2.5 text-xs font-medium tracking-[0.08em] text-white shadow-[0_10px_24px_-10px_rgba(128,46,64,0.58)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#863848] active:translate-y-0 whitespace-nowrap"
          >
            <CalendarHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Save The Date</span>
          </button>
        </div>

        {/* Gentle scroll hint resting near the bottom fountain edge */}
        <a
          href="#ayat-suci"
          aria-label="Gulir ke bagian selanjutnya"
          className="animate-gentle-bob absolute bottom-5 left-1/2 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#D4B3AA]/90 bg-[#FCF8F7]/85 text-[#7A3F4C] backdrop-blur-sm transition-colors hover:bg-[#FCF8F7]"
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>

      <FloralRibbonBand />

      {/* Ayat Suci / Wedding Quote inside tall double-lined oval arch */}
      <section
        id="ayat-suci"
        aria-label="Kutipan Ayat Pernikahan"
        className="bg-watercolor-paper relative px-5 py-16 sm:px-9 sm:py-20"
      >
        <Reveal>
          <div className="arch-oval-card mx-auto flex max-w-[440px] flex-col items-center overflow-hidden px-7 pb-6 pt-14 text-center sm:px-11 sm:pt-16">
            <FloralCrest className="mb-5" />

            <blockquote className="text-[14.5px] leading-[1.85] italic text-[#4E353A] sm:text-[15.5px]">
              “{WEDDING_DATA.quote.text}”
            </blockquote>

            <OrnamentalDivider compact className="my-5" />

            <cite className="text-sm font-medium not-italic tracking-[0.06em] text-[#7D3A49]">
              — {WEDDING_DATA.quote.source} —
            </cite>

            <PalaceFloralVignette className="mt-4 w-[112%] max-w-none" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
