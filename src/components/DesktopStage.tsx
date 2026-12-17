import { RotateCcw } from 'lucide-react';
import { CHAPTER_LINKS, WEDDING_DATA } from '../data/weddingData';
import type { InvitationPhase } from './OpeningSequence';

interface DesktopStageProps {
  phase: InvitationPhase;
  activeChapter: string;
  guestName: string;
  onJumpTo: (sectionId: string) => void;
  onReplay: () => void;
}

export function DesktopStage({
  phase,
  activeChapter,
  guestName,
  onJumpTo,
  onReplay,
}: DesktopStageProps) {
  const isOpened = phase === 'opened';
  const showPalace =
    phase === 'cover' ||
    (isOpened &&
      (activeChapter === 'mempelai' ||
        activeChapter === 'galeri' ||
        activeChapter === 'gift' ||
        activeChapter === 'ucapan'));

  return (
    <aside
      aria-label="Tampilan Utama Undangan"
      className="relative hidden h-screen flex-1 overflow-hidden bg-[#F3E5E2] lg:sticky lg:top-0 lg:flex lg:flex-col lg:justify-between"
    >
      {/* Complementary cross-fading atmospheric backdrop plates (never duplicating the right pane) */}
      <img
        src={WEDDING_DATA.assets.coverCouple}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-all duration-[1400ms] ease-out ${
          !showPalace ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
        }`}
      />
      <img
        src={WEDDING_DATA.assets.palaceGarden}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-out ${
          showPalace ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
        }`}
      />

      {/* Focused top and bottom warm rose-espresso scrims keep the middle subject radiant & bright */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#241115]/70 via-[#241115]/28 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#241216]/90 via-[#2E181E]/52 to-transparent"
      />

      {/* Quiet inset editorial hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-[#F8E9E6]/28 xl:inset-8"
      />

      {/* Top row: quiet metadata without pill clutter */}
      <div className="relative z-10 flex items-center justify-between px-12 pt-11 text-xs tracking-[0.16em] text-[#F9EEEC]/90 xl:px-14 xl:pt-13">
        <div className="flex items-center gap-2.5 whitespace-nowrap">
          <span>Undangan Pernikahan</span>
          <span aria-hidden="true">·</span>
          <span>{WEDDING_DATA.weddingDateNumeric}</span>
        </div>
        {isOpened && (
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs tracking-normal text-[#F9EEEC]/85 underline-offset-4 transition-colors hover:text-white hover:underline whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Putar ulang pembuka</span>
          </button>
        )}
      </div>

      {/* Bottom row: monumental romantic lockup & single-line chapter navigation */}
      <div className="relative z-10 px-12 pb-12 xl:px-14 xl:pb-14">
        <p className="text-xs tracking-[0.24em] text-[#F5DDD9]/90">{WEDDING_DATA.eyebrow}</p>
        <p className="mt-2 font-script text-[4.5rem] leading-[1.02] text-[#FFF9F8] drop-shadow-sm xl:text-[5.25rem]">
          {WEDDING_DATA.coupleShort}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#F9ECEA]/92">
          <span>{WEDDING_DATA.weddingDateLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{WEDDING_DATA.venueShort}</span>
        </div>

        <p className="mt-4 text-xs italic text-[#F2D9D5]/88">
          Untuk {guestName}
        </p>

        {isOpened && (
          <nav
            aria-label="Navigasi bagian undangan"
            className="mt-7 flex items-center gap-6 border-t border-[#F8E9E6]/24 pt-5"
          >
            {CHAPTER_LINKS.map((item) => {
              const active = activeChapter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onJumpTo(item.id)}
                  className={`cursor-pointer border-b pb-1 text-sm transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#F8E9E6] font-medium text-white'
                      : 'border-transparent text-[#F4DEDC]/80 hover:border-[#F4DEDC]/55 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </aside>
  );
}
