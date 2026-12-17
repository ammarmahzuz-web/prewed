import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WEDDING_DATA, type GalleryPhoto } from '../../data/weddingData';
import {
  FloralCrest,
  FloralRibbonBand,
  OrnamentalDivider,
  PalaceFloralVignette,
  SafeImage,
} from '../Ornaments';
import { Reveal } from '../Reveal';

interface LightboxModalProps {
  photos: readonly GalleryPhoto[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

function LightboxModal({ photos, activeIndex, onClose, onChangeIndex }: LightboxModalProps) {
  const current = photos[activeIndex];
  const count = photos.length;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % count);
      else if (event.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + count) % count);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, count, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto ${current.caption}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1F1316]/92 px-4 py-6 backdrop-blur-sm"
    >
      <div className="flex w-full max-w-[780px] items-center justify-between pb-3 text-xs text-[#F4DFDC]">
        <span className="tabular-nums" data-testid="lightbox-counter">
          {activeIndex + 1} / {count}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup galeri"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-[780px] flex-col items-center"
      >
        <div className="relative flex max-h-[72dvh] w-full items-center justify-center overflow-hidden rounded-xl bg-[#2B1B1F]">
          <SafeImage
            src={current.src}
            alt={current.alt}
            loading="eager"
            className="max-h-[72dvh] w-auto max-w-full object-contain"
          />

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + count) % count)}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1F1316]/70 text-white transition-colors hover:bg-[#1F1316]/90"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % count)}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1F1316]/70 text-white transition-colors hover:bg-[#1F1316]/90"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 text-center">
          <p className="text-base font-medium text-[#FFF8F7]">{current.caption}</p>
          <p className="mt-0.5 text-xs italic text-[#E4C9C5]">{current.subcaption}</p>
        </div>
      </div>
    </div>
  );
}

export function StoryAndGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { loveStory, gallery } = WEDDING_DATA;

  return (
    <>
      <FloralRibbonBand />

      {/* Love Story */}
      <section
        id="love-story"
        aria-labelledby="love-story-heading"
        className="bg-watercolor-blush relative overflow-hidden px-6 py-16 text-center sm:px-10 sm:py-20"
      >
        <PalaceFloralVignette className="mx-auto mb-4 max-w-[360px]" />

        <Reveal>
          <h2
            id="love-story-heading"
            className="font-script text-[2.85rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.3rem]"
          >
            {loveStory.title}
          </h2>
          <p className="mx-auto mt-2 max-w-[340px] text-[14px] italic text-[#684B50]">
            {loveStory.intro}
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-8 max-w-[400px]">
          <div className="overflow-hidden rounded-2xl border border-[#DFC4BC] bg-[#FFFDFC] p-2 shadow-[0_14px_34px_-24px_rgba(74,43,49,0.3)]">
            <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#F4E4E0]">
              <SafeImage
                src={loveStory.photo}
                alt={loveStory.photoAlt}
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 max-w-[390px] divide-y divide-[#E3CCC6]">
          {loveStory.milestones.map((item) => (
            <Reveal key={item.id} className="py-6 first:pt-2 last:pb-2">
              <p className="text-xs tracking-[0.16em] text-[#8B4352]">{item.period}</p>
              <h3 className="mt-1 text-lg font-medium text-[#3D282C]">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.8] text-[#5C4146]">{item.narrative}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Galeri Foto */}
      <section
        id="galeri"
        aria-labelledby="galeri-heading"
        className="bg-watercolor-paper relative px-5 py-16 text-center sm:px-9 sm:py-20"
      >
        <Reveal>
          <h2
            id="galeri-heading"
            className="font-script text-[2.85rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.3rem]"
          >
            {gallery.title}
          </h2>
          <OrnamentalDivider compact className="my-3" />
          <p className="mx-auto max-w-[340px] text-[14px] text-[#684B50]">{gallery.subtitle}</p>
        </Reveal>

        <div className="mx-auto mt-9 grid max-w-[460px] grid-cols-2 gap-3 sm:gap-4">
          {gallery.photos.map((photo, index) => {
            const isWide = photo.span === 'wide';
            return (
              <Reveal key={photo.id} className={isWide ? 'col-span-2' : 'col-span-1'}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Lihat foto ${photo.caption}`}
                  className={`group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#E4CCC6] bg-[#F3E3DF] text-left shadow-[0_10px_26px_-22px_rgba(74,43,49,0.4)] transition-transform duration-300 hover:-translate-y-0.5 ${
                    isWide ? 'aspect-[4/3]' : 'aspect-[3/4]'
                  }`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      photo.imageClassName ?? 'object-center'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#28171B]/68 via-[#28171B]/20 to-transparent px-3.5 pb-3 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <p className="truncate text-xs font-medium text-white">{photo.caption}</p>
                  </div>
                </button>
              </Reveal>
            );
          })}

          {/* Intentional archival monogram keepsake plate balancing the 2-column grid */}
          <Reveal className="col-span-1">
            <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-xl border border-[#D8B9B0] bg-gradient-to-b from-[#FAF0EE] to-[#F2E0DC] p-5 text-center shadow-[inset_0_0_0_5px_#FCF8F7,inset_0_0_0_6px_#E6CFC8]">
              <FloralCrest className="mb-3 h-10 w-18" />
              <p className="font-script text-[2.2rem] leading-none text-[#4E2F36]">
                {WEDDING_DATA.monogram}
              </p>
              <OrnamentalDivider compact className="my-3" />
              <p className="text-[11px] tracking-[0.2em] text-[#7D4A55] tabular-nums">
                {WEDDING_DATA.weddingDateNumeric}
              </p>
              <p className="mt-2 text-xs italic text-[#684B50]">{gallery.keepsakeLine}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {lightboxIndex !== null && (
        <LightboxModal
          photos={gallery.photos}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </>
  );
}
