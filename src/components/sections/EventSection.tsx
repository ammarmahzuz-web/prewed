import { useEffect, useState } from 'react';
import { CalendarPlus, Check, Clock, MapPin } from 'lucide-react';
import { WEDDING_DATA, type EventSchedule } from '../../data/weddingData';
import { downloadTextFile } from '../../utils/clipboard';
import { buildWeddingIcs, computeCountdown, padTwo } from '../../utils/weddingHelpers';
import {
  FloralRibbonBand,
  OrnamentalDivider,
  PalaceFloralVignette,
  SafeImage,
} from '../Ornaments';
import { Reveal } from '../Reveal';

function EventOvalCard({ event }: { event: EventSchedule }) {
  return (
    <Reveal>
      <article className="arch-oval-card mx-auto flex max-w-[430px] flex-col items-center overflow-hidden px-7 pb-5 pt-16 text-center sm:px-10 sm:pt-20">
        <h3 className="font-script text-[2.65rem] leading-[1.12] font-normal text-[#472B31] sm:text-[3rem]">
          {event.title}
        </h3>
        <OrnamentalDivider compact className="my-3.5" />

        <p className="text-[15px] font-medium text-[#3D282C]">{event.dayDate}</p>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#684B50]">
          <Clock className="h-3.5 w-3.5 text-[#9F4759]" aria-hidden="true" />
          <span>{event.timeRange}</span>
        </p>

        <div className="my-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC4BC] bg-[#FAF0EE] text-[#8E3F50]">
          <MapPin className="h-4 w-4" aria-hidden="true" />
        </div>

        <p className="text-[15px] font-medium text-[#3D282C]">{event.venueName}</p>
        <p className="mt-1.5 max-w-[280px] text-[13.5px] leading-relaxed text-[#684B50]">
          {event.address}
        </p>

        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka lokasi ${event.title} di Google Maps`}
          className="relative z-10 mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#9F4759] px-6 py-2.5 text-xs font-medium tracking-[0.06em] text-white shadow-[0_8px_20px_-8px_rgba(128,46,64,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#863848] whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Google Maps</span>
        </a>

        <PalaceFloralVignette className="mt-3 w-[114%] max-w-none" />
      </article>
    </Reveal>
  );
}

export function EventSection() {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(WEDDING_DATA.weddingDateIso, Date.now()),
  );
  const [calendarSaved, setCalendarSaved] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(WEDDING_DATA.weddingDateIso, Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleDownloadCalendar = () => {
    const ics = buildWeddingIcs({
      title: `Pernikahan ${WEDDING_DATA.coupleShort}`,
      description: `Akad Nikah & Resepsi ${WEDDING_DATA.bride.fullName} & ${WEDDING_DATA.groom.fullName}.`,
      location: `${WEDDING_DATA.events[0].venueName}, ${WEDDING_DATA.events[0].address}`,
      startIso: WEDDING_DATA.weddingDateIso,
      endIso: WEDDING_DATA.weddingEndIso,
      uid: 'nadira-rafi-wedding-2027@undangan',
    });
    downloadTextFile('undangan-nadira-rafi.ics', ics, 'text/calendar;charset=utf-8');
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3000);
  };

  const units = [
    { label: 'Hari', value: padTwo(countdown.days) },
    { label: 'Jam', value: padTwo(countdown.hours) },
    { label: 'Menit', value: padTwo(countdown.minutes) },
    { label: 'Detik', value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="save-the-date"
      aria-labelledby="save-the-date-heading"
      className="bg-watercolor-paper relative overflow-hidden"
    >
      {/* Clean wide editorial portrait framing the top of Save The Date */}
      <div className="relative h-[260px] w-full overflow-hidden sm:h-[300px]">
        <SafeImage
          src={WEDDING_DATA.saveTheDate.photo}
          alt={WEDDING_DATA.saveTheDate.photoAlt}
          className="h-full w-full object-cover object-[50%_20%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F3E2DE] to-transparent"
        />
      </div>

      <FloralRibbonBand className="my-0" />

      <div className="px-5 pb-18 pt-12 text-center sm:px-9 sm:pb-22 sm:pt-14">
        <Reveal>
          <h2
            id="save-the-date-heading"
            className="font-script text-[2.85rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.3rem]"
          >
            {WEDDING_DATA.saveTheDate.title}
          </h2>
          <p className="mx-auto mt-2 max-w-[340px] text-[14px] leading-relaxed text-[#684B50]">
            {WEDDING_DATA.saveTheDate.subtitle}
          </p>

          {countdown.isPast ? (
            <p className="mt-6 text-base font-medium italic text-[#863848]">
              Alhamdulillah, hari bahagia kami telah tiba.
            </p>
          ) : (
            <div
              data-testid="countdown-grid"
              aria-label="Hitung mundur menuju hari pernikahan"
              className="mx-auto mt-7 grid max-w-[400px] grid-cols-4 gap-2.5 sm:gap-3.5"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center justify-center rounded-xl bg-[#9F4759] px-2 py-3.5 text-white shadow-[0_10px_22px_-12px_rgba(114,46,60,0.65)]"
                >
                  <span className="text-xl font-semibold leading-none tabular-nums sm:text-2xl">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 text-[11px] tracking-wide text-[#FCECEE]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleDownloadCalendar}
            className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#CFAFA6] bg-[#FFFDFC] px-5 py-2 text-xs font-medium text-[#7D3A49] transition-colors hover:border-[#9F4759] hover:bg-[#9F4759] hover:text-white whitespace-nowrap"
          >
            {calendarSaved ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>File kalender diunduh</span>
              </>
            ) : (
              <>
                <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Tambahkan ke Kalender</span>
              </>
            )}
          </button>
        </Reveal>

        <div className="mt-12 space-y-10 sm:mt-14 sm:space-y-12">
          {WEDDING_DATA.events.map((event) => (
            <EventOvalCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
