import { Instagram } from 'lucide-react';
import { WEDDING_DATA, type PersonProfile } from '../../data/weddingData';
import {
  OrnamentalDivider,
  PalaceFloralVignette,
  ScallopedPortraitFrame,
} from '../Ornaments';
import { Reveal } from '../Reveal';

function CoupleCard({ profile }: { profile: PersonProfile }) {
  return (
    <Reveal className="flex flex-col items-center text-center">
      <ScallopedPortraitFrame
        src={profile.photo}
        alt={profile.photoAlt}
        imageClassName={profile.photoClassName}
      />

      <p className="mt-11 text-xs tracking-[0.18em] text-[#7D5C62]">{profile.roleLabel}</p>
      <h3 className="mt-1.5 font-script text-[2.45rem] leading-[1.15] font-normal text-[#472B31] sm:text-[2.85rem]">
        {profile.fullName}
      </h3>
      <p className="mt-2 max-w-[300px] text-[13.5px] leading-relaxed text-[#684B50]">
        {profile.parentsLine}
      </p>

      <a
        href={profile.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram ${profile.fullName} (${profile.instagramHandle})`}
        className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D4B2A9] bg-[#FFFDFC] px-4 py-1.5 text-xs font-medium text-[#7D3A49] transition-colors hover:border-[#9F4759] hover:bg-[#9F4759] hover:text-white whitespace-nowrap"
      >
        <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{profile.instagramHandle}</span>
      </a>
    </Reveal>
  );
}

export function CoupleSection() {
  return (
    <section
      id="mempelai"
      aria-labelledby="mempelai-heading"
      className="bg-watercolor-blush relative overflow-hidden px-6 py-16 text-center sm:px-10 sm:py-20"
    >
      <PalaceFloralVignette className="mx-auto mb-6 max-w-[380px]" />

      <Reveal className="mx-auto max-w-[400px]">
        <h2
          id="mempelai-heading"
          className="font-script text-[2.75rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.2rem]"
        >
          {WEDDING_DATA.greeting.title}
        </h2>
        <OrnamentalDivider compact className="my-3.5" />
        <p className="text-sm font-medium italic text-[#6D3B46]">
          {WEDDING_DATA.greeting.arabicNote}
        </p>
        <p className="mt-3 text-[14px] leading-[1.8] text-[#5C4146] sm:text-[15px]">
          {WEDDING_DATA.greeting.intro}
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col items-center">
        <CoupleCard profile={WEDDING_DATA.bride} />

        <div
          aria-hidden="true"
          className="my-10 flex items-center justify-center gap-4 text-[#B8926A]"
        >
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#CFAFA6]" />
          <span className="font-script text-5xl leading-none text-[#8B4352]">&amp;</span>
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#CFAFA6]" />
        </div>

        <CoupleCard profile={WEDDING_DATA.groom} />
      </div>

      <PalaceFloralVignette className="mx-auto mt-14 max-w-[400px]" />
    </section>
  );
}
