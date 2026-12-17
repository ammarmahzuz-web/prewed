import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DesktopStage } from './components/DesktopStage';
import { FloatingControls } from './components/FloatingControls';
import {
  CoverScreen,
  DoorTransitionStage,
  type InvitationPhase,
} from './components/OpeningSequence';
import { SharedSvgDefs } from './components/Ornaments';
import { CoupleSection } from './components/sections/CoupleSection';
import { EventSection } from './components/sections/EventSection';
import { HeroAndQuote } from './components/sections/HeroAndQuote';
import { RsvpAndClosing } from './components/sections/RsvpAndClosing';
import { StoryAndGallery } from './components/sections/StoryAndGallery';
import { StreamingAndGift } from './components/sections/StreamingAndGift';
import { ambientMusic } from './utils/ambientMusic';
import {
  hasCustomGuestName,
  isAutostartEnabled,
  parseGuestName,
} from './utils/weddingHelpers';

const OBSERVED_SECTIONS = [
  'hero',
  'ayat-suci',
  'mempelai',
  'save-the-date',
  'love-story',
  'galeri',
  'gift',
  'ucapan',
] as const;

export default function App() {
  const initialSearch = typeof window !== 'undefined' ? window.location.search : '';
  const guestName = useMemo(() => parseGuestName(initialSearch), [initialSearch]);
  const initialFormName = useMemo(
    () => (hasCustomGuestName(initialSearch) ? guestName : ''),
    [guestName, initialSearch],
  );

  const [phase, setPhase] = useState<InvitationPhase>(() =>
    isAutostartEnabled(initialSearch) ? 'opened' : 'cover',
  );
  const [activeChapter, setActiveChapter] = useState<string>('hero');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      ambientMusic.dispose();
    };
  }, [clearTimers]);

  // Preload opening transition artwork so the 3D door reveal is immediately crisp.
  useEffect(() => {
    const preload = [
      '/src/assets/images/palace_garden_scene_1797474696815.jpg',
      '/src/assets/images/hero_fountain_backdrop_1797474697172.jpg',
      '/src/assets/images/rose_garland_alpha.png',
    ];
    for (const src of preload) {
      const img = new Image();
      img.src = src;
    }
  }, []);

  // Track the visible chapter for desktop stage crossfade & active link underline.
  useEffect(() => {
    if (phase !== 'opened' || typeof IntersectionObserver === 'undefined') return;
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [phase]);

  const startOpeningSequence = useCallback(
    (startAudio: boolean) => {
      clearTimers();
      window.scrollTo({ top: 0, behavior: 'auto' });

      if (startAudio) {
        void ambientMusic.play().then((ok) => setMusicPlaying(ok));
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        setPhase('opened');
        return;
      }

      setPhase('doors');
      timersRef.current.push(
        window.setTimeout(() => setPhase('palace'), 1550),
        window.setTimeout(() => setPhase('fountain'), 3050),
        window.setTimeout(() => setPhase('opened'), 4150),
      );
    },
    [clearTimers],
  );

  const handleOpenInvitation = useCallback(() => {
    startOpeningSequence(true);
  }, [startOpeningSequence]);

  const handleSkipIntro = useCallback(() => {
    clearTimers();
    setPhase('opened');
  }, [clearTimers]);

  const handleReplay = useCallback(() => {
    startOpeningSequence(false);
  }, [startOpeningSequence]);

  const handleToggleMusic = useCallback(() => {
    if (ambientMusic.isPlaying()) {
      ambientMusic.pause();
      setMusicPlaying(false);
    } else {
      void ambientMusic.play().then((ok) => setMusicPlaying(ok));
    }
  }, []);

  const handleJumpTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const isOpened = phase === 'opened';

  return (
    <div
      data-testid="invitation-root"
      data-phase={phase}
      className="min-h-[100dvh] w-full bg-[#FCF8F7] lg:flex lg:items-start"
    >
      <SharedSvgDefs />

      {/* Desktop sticky 58% editorial showcase pane */}
      <DesktopStage
        phase={phase}
        activeChapter={activeChapter}
        guestName={guestName}
        onJumpTo={handleJumpTo}
        onReplay={handleReplay}
      />

      {/* Primary interactive invitation column (full width on mobile, tablet-proportioned on desktop) */}
      <div className="relative mx-auto min-h-[100dvh] w-full max-w-[560px] bg-[#FCF8F7] shadow-[0_0_50px_rgba(74,43,49,0.08)] lg:mx-0 lg:w-[44%] lg:min-w-[480px] lg:max-w-[620px] lg:shrink-0 lg:border-l lg:border-[#E5CFCB] lg:shadow-none">
        {phase === 'cover' && (
          <CoverScreen guestName={guestName} onOpen={handleOpenInvitation} />
        )}

        {(phase === 'doors' || phase === 'palace' || phase === 'fountain') && (
          <DoorTransitionStage phase={phase} onSkip={handleSkipIntro} />
        )}

        {isOpened && (
          <main id="undangan-utama">
            <HeroAndQuote onSaveDateClick={() => handleJumpTo('save-the-date')} />
            <CoupleSection />
            <EventSection />
            <StoryAndGallery />
            <StreamingAndGift />
            <RsvpAndClosing initialGuestName={initialFormName} onReplay={handleReplay} />
          </main>
        )}
      </div>

      <FloatingControls
        visible={phase !== 'cover'}
        isPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
      />
    </div>
  );
}
