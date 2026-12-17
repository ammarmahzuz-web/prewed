import { useEffect, useState } from 'react';
import { MailOpen } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  FlutteringButterflies,
  OrnamentalDivider,
  RoseGarlandTrim,
  SafeImage,
} from './Ornaments';

export type InvitationPhase = 'cover' | 'doors' | 'palace' | 'fountain' | 'opened';

interface CoverScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function CoverScreen({ guestName, onOpen }: CoverScreenProps) {
  return (
    <section
      aria-label="Sampul Undangan Pernikahan"
      className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[#FCF8F7]"
    >
      {/* Full-bleed upper couple portrait melting smoothly into blush pearl paper */}
      <div className="absolute inset-x-0 top-0 h-[76%]">
        <SafeImage
          src={WEDDING_DATA.assets.coverCouple}
          alt={`Potret ${WEDDING_DATA.coupleShort}`}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[50%_18%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FCF8F7]/10 via-transparent to-[#FCF8F7]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-[#FCF8F7] via-[#FCF8F7]/85 to-transparent"
        />
      </div>

      {/* Foreground typography & primary open action */}
      <div className="relative z-10 flex flex-col items-center px-6 pb-32 pt-8 text-center sm:pb-36">
        <p className="text-xs font-medium tracking-[0.22em] text-[#684B50]">
          {WEDDING_DATA.eyebrow}
        </p>
        <h1 className="mt-1.5 font-script text-[3.25rem] leading-[1.08] font-normal text-[#472B31] text-balance sm:text-[3.75rem]">
          {WEDDING_DATA.coupleShort}
        </h1>

        <OrnamentalDivider compact className="my-2.5" />

        <p className="text-xs italic text-[#684B50]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
        <p
          data-testid="cover-guest-name"
          className="mt-1 max-w-[280px] truncate text-lg font-medium text-[#3D282C] sm:text-xl"
        >
          {guestName}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="mt-5 inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#9F4759] px-8 py-3 text-sm font-medium tracking-wide text-white shadow-[0_12px_26px_-10px_rgba(128,46,64,0.62)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#863848] active:translate-y-0 active:bg-[#722E3C] whitespace-nowrap"
        >
          <MailOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Buka Undangan</span>
        </button>
      </div>

      {/* Full transparent sweeping watercolor rose garland anchored along bottom */}
      <RoseGarlandTrim className="pointer-events-none absolute -bottom-2 -left-2 -right-2 z-[5]" />
    </section>
  );
}

function FrenchDoorLeaf({ side, isOpen }: { side: 'left' | 'right'; isOpen: boolean }) {
  const isLeft = side === 'left';
  return (
    <div
      className={`door-leaf relative flex h-full w-1/2 flex-col border-y-[10px] border-[#F1D8D2] bg-[#F1D8D2]/95 p-2.5 shadow-[inset_0_0_0_1px_#C3988C,0_14px_34px_rgba(61,40,44,0.22)] sm:p-3.5 ${
        isLeft
          ? 'door-leaf-left border-l-[10px] border-r-[3px] border-r-[#BC8E81]'
          : 'door-leaf-right border-r-[10px] border-l-[3px] border-l-[#BC8E81]'
      } ${isOpen ? 'is-open' : ''}`}
    >
      {/* Inner gilded molding ring */}
      <div className="relative flex h-full w-full flex-col gap-2 border border-[#C3988C] bg-[#F9EAE6]/88 p-1.5 sm:gap-2.5 sm:p-2">
        {/* Top graceful arched fanlight frosted glass pane */}
        <div
          className={`relative h-[16%] w-full overflow-hidden border border-[#C1968A] bg-[#FFF8F6]/62 shadow-[inset_0_0_18px_rgba(255,255,255,0.85)] backdrop-blur-[3px] ${
            isLeft ? 'rounded-tl-[72px]' : 'rounded-tr-[72px]'
          }`}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-[#FCEFEA]/25 to-[#EED0CA]/35" />
        </div>

        {/* Middle tall slender 2x3 frosted glass panes letting the palace garden glow through */}
        <div className="grid flex-1 grid-cols-2 grid-rows-3 gap-1.5 sm:gap-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden border border-[#C1968A] bg-[#FFF7F5]/56 shadow-[inset_0_0_14px_rgba(255,255,255,0.8)] backdrop-blur-[2.5px]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#F2D5CF]/35 via-transparent to-white/75" />
            </div>
          ))}
        </div>

        {/* Lower paneled blush-ivory dado */}
        <div className="h-[19%] w-full border border-[#CCA499] bg-gradient-to-b from-[#F4DFDA] to-[#ECD1CA] p-1.5">
          <div className="h-full w-full border border-[#D4B1A7] bg-[#F9ECE9]/60" />
        </div>

        {/* Antique champagne-gold door handle */}
        <div
          className={`absolute top-[52%] -translate-y-1/2 ${
            isLeft ? 'right-1.5' : 'left-1.5'
          } flex flex-col items-center`}
        >
          <span className="h-8 w-2 rounded-full border border-[#8F6A42] bg-gradient-to-b from-[#E5C69D] via-[#C3996B] to-[#9E754A] shadow-sm" />
        </div>
      </div>
    </div>
  );
}

interface DoorTransitionStageProps {
  phase: Exclude<InvitationPhase, 'cover' | 'opened'>;
  onSkip: () => void;
}

export function DoorTransitionStage({ phase, onSkip }: DoorTransitionStageProps) {
  const [doorsSwung, setDoorsSwung] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDoorsSwung(true);
    }, 360);
    return () => window.clearTimeout(timer);
  }, []);

  const isPalaceOrLater = phase === 'palace' || phase === 'fountain';
  const isFountain = phase === 'fountain';

  return (
    <section
      aria-label="Animasi Pembuka Undangan"
      data-testid="opening-sequence"
      data-phase={phase}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#FCF8F7]"
    >
      {/* Layer 1: Settled courtyard fountain hero backdrop fading in during fountain phase */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${
          isFountain ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img
          src={WEDDING_DATA.assets.heroFountain}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-bottom"
        />
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 pb-28 text-center transition-all duration-1000 ease-out ${
            isFountain ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#684B50]">
            {WEDDING_DATA.eyebrow}
          </p>
          <p className="mt-2 font-script text-[3.4rem] leading-[1.08] text-[#472B31] sm:text-[3.9rem]">
            {WEDDING_DATA.coupleShort}
          </p>
          <p className="mt-2 text-sm text-[#684B50]">{WEDDING_DATA.weddingDateLabel}</p>
        </div>
      </div>

      {/* Layer 2: Dreamy watercolor palace garden pathway zooming gently forward */}
      <div
        className={`absolute inset-0 transition-all duration-[1800ms] ease-out will-change-transform ${
          isFountain
            ? 'scale-[1.28] opacity-0'
            : isPalaceOrLater
              ? 'scale-[1.16] opacity-100'
              : 'scale-[1.02] opacity-100'
        }`}
      >
        <img
          src={WEDDING_DATA.assets.palaceGarden}
          alt="Ilustrasi taman istana putih menyambut tamu undangan"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <FlutteringButterflies variant="garden" />
      </div>

      {/* Layer 3: Ornate 3D double French doors & transparent rose arch frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center p-5 transition-all duration-[1350ms] ease-in-out will-change-transform sm:p-8 ${
          isPalaceOrLater ? 'scale-[1.42] opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="relative flex h-[84%] w-full max-w-[440px] flex-col rounded-t-[20px] border-[8px] border-[#EED7D2] bg-transparent p-2 shadow-[0_24px_60px_rgba(74,43,49,0.22),inset_0_0_0_2px_#C69D91]">
          {/* Transom header molding */}
          <div className="mb-1.5 flex h-7 shrink-0 items-center justify-center border border-[#CFA99E] bg-gradient-to-r from-[#F4DFDA] via-[#FBF1EE] to-[#F4DFDA]">
            <span className="h-2 w-2 rotate-45 border border-[#B8926A] bg-[#FCF8F7]" />
          </div>

          {/* 3D swinging door pair */}
          <div className="door-perspective relative flex flex-1 overflow-visible">
            <FrenchDoorLeaf side="left" isOpen={doorsSwung} />
            <FrenchDoorLeaf side="right" isOpen={doorsSwung} />
          </div>

          {/* Crowning transparent watercolor rose arch garland */}
          <RoseGarlandTrim
            flipped
            className="absolute -left-9 -right-9 -top-14 sm:-left-12 sm:-right-12 sm:-top-18"
          />
          <RoseGarlandTrim className="absolute -bottom-11 -left-8 -right-8 sm:-bottom-14 sm:-left-10 sm:-right-10" />
        </div>
      </div>

      {/* Accessible skip control */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center">
        <button
          type="button"
          onClick={onSkip}
          className="cursor-pointer rounded-full border border-[#D4B3AA] bg-[#FCF8F7]/85 px-5 py-2 text-xs font-medium text-[#5A3D43] backdrop-blur-sm transition-colors hover:bg-[#FCF8F7] hover:text-[#3D282C]"
        >
          Lewati animasi
        </button>
      </div>
    </section>
  );
}
