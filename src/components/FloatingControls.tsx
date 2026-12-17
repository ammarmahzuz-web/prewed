import { useEffect, useState } from 'react';
import { ArrowUp, Disc3, VolumeX } from 'lucide-react';

interface FloatingControlsProps {
  visible: boolean;
  isPlaying: boolean;
  onToggleMusic: () => void;
}

export function FloatingControls({
  visible,
  isPlaying,
  onToggleMusic,
}: FloatingControlsProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const handleScroll = () => {
      setShowTop(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-2.5 sm:right-6">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4B2A9] bg-[#FCF8F7]/92 text-[#5A3B41] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#FCF8F7] hover:text-[#3D282C]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4B2A9] bg-[#FCF8F7]/94 text-[#8B3D4E] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#FCF8F7] hover:text-[#6E2D3B]"
      >
        {isPlaying ? (
          <Disc3 className="h-5 w-5 animate-slow-spin" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
