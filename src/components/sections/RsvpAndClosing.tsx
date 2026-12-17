import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  HelpCircle,
  RotateCcw,
  Send,
  Share2,
  X,
} from 'lucide-react';
import {
  WEDDING_DATA,
  type AttendanceStatus,
  type WishEntry,
} from '../../data/weddingData';
import { createWishId, loadWishes, saveWishes } from '../../services/wishStore';
import { copyTextToClipboard } from '../../utils/clipboard';
import {
  WISH_MESSAGE_MAX,
  WISH_NAME_MAX,
  buildGuestInviteUrl,
  filterWishes,
  formatAttendanceLabel,
  formatRelativeTimeId,
  summarizeAttendance,
  validateWishInput,
  type AttendanceFilter,
  type WishValidationErrors,
} from '../../utils/weddingHelpers';
import {
  FloralRibbonBand,
  OrnamentalDivider,
  ScallopedPortraitFrame,
} from '../Ornaments';
import { Reveal } from '../Reveal';

function GuestLinkModal({ onClose }: { onClose: () => void }) {
  const [recipient, setRecipient] = useState('');
  const [copied, setCopied] = useState(false);

  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://undangan.contoh';

  const generatedUrl = useMemo(
    () => buildGuestInviteUrl(baseUrl, recipient),
    [baseUrl, recipient],
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(generatedUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guest-link-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231518]/70 px-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="porcelain-card relative w-full max-w-[420px] rounded-2xl px-6 py-7 text-left"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pembuat tautan tamu"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#684B50] transition-colors hover:bg-[#F3E2DF] hover:text-[#3D282C]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h3
          id="guest-link-title"
          className="text-center font-script text-[2.2rem] leading-tight text-[#472B31]"
        >
          Buat Link Tamu
        </h3>
        <p className="mt-1 text-center text-xs leading-relaxed text-[#684B50]">
          Masukkan nama tamu untuk membuat tautan undangan khusus yang menampilkan nama mereka di
          sampul.
        </p>

        <div className="mt-5">
          <label
            htmlFor="guest-link-input"
            className="block text-xs font-medium text-[#5A3D43]"
          >
            Nama Tamu
          </label>
          <input
            id="guest-link-input"
            type="text"
            value={recipient}
            maxLength={80}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Contoh: Budi Santoso & Keluarga"
            className="mt-1.5 w-full rounded-lg border border-[#D8B9B0] bg-white px-3.5 py-2.5 text-sm text-[#3D282C] placeholder:text-[#9E8287] focus:border-[#9F4759]"
          />
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium text-[#5A3D43]">Tautan Undangan</p>
          <p
            data-testid="generated-guest-url"
            className="mt-1.5 break-all rounded-lg border border-[#E7D4CF] bg-[#FAF2F0] px-3 py-2 text-xs text-[#4F363B]"
          >
            {generatedUrl}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9F4759] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#863848] whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Tautan tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Salin Tautan Undangan</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function AttendanceIcon({ status }: { status: AttendanceStatus }) {
  if (status === 'hadir') {
    return <Check className="h-3.5 w-3.5 text-[#2B553B]" aria-hidden="true" />;
  }
  if (status === 'tidak_hadir') {
    return <X className="h-3.5 w-3.5 text-[#7D2F3F]" aria-hidden="true" />;
  }
  return <HelpCircle className="h-3.5 w-3.5 text-[#7D5C62]" aria-hidden="true" />;
}

interface RsvpAndClosingProps {
  initialGuestName: string;
  onReplay: () => void;
}

export function RsvpAndClosing({ initialGuestName, onReplay }: RsvpAndClosingProps) {
  const [wishes, setWishes] = useState<WishEntry[]>(() => loadWishes());
  const [name, setName] = useState(initialGuestName);
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('hadir');
  const [errors, setErrors] = useState<WishValidationErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [filter, setFilter] = useState<AttendanceFilter>('semua');
  const [linkModalOpen, setLinkModalOpen] = useState(false);

  const summary = useMemo(() => summarizeAttendance(wishes), [wishes]);
  const visibleWishes = useMemo(() => filterWishes(wishes, filter), [wishes, filter]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateWishInput({ name, message, attendance });
    if (!result.valid) {
      setErrors(result.errors);
      setFeedback(null);
      return;
    }

    const entry: WishEntry = {
      id: createWishId(),
      name: result.sanitized.name,
      message: result.sanitized.message,
      attendance: result.sanitized.attendance,
      createdAt: new Date().toISOString(),
    };

    const next = [entry, ...wishes];
    setWishes(next);
    const persisted = saveWishes(next);
    setErrors({});
    setName('');
    setMessage('');
    setAttendance('hadir');
    setFilter('semua');
    setFeedback(
      persisted
        ? 'Terima kasih, ucapan dan doa Anda telah tersimpan.'
        : 'Ucapan ditampilkan, namun penyimpanan browser sedang tidak tersedia.',
    );
  };

  const nowMs = Date.now();
  const filterOptions: ReadonlyArray<{ value: AttendanceFilter; label: string }> = [
    { value: 'semua', label: 'Semua' },
    { value: 'hadir', label: 'Hadir' },
    { value: 'tidak_hadir', label: 'Tidak Hadir' },
  ];

  return (
    <>
      <FloralRibbonBand />

      {/* Ucapan & Doa (RSVP & Guestbook) */}
      <section
        id="ucapan"
        aria-labelledby="ucapan-heading"
        className="bg-watercolor-paper relative px-5 py-16 sm:px-9 sm:py-20"
      >
        <Reveal className="mx-auto max-w-[440px]">
          <div className="porcelain-card rounded-2xl px-5 py-8 sm:px-7 sm:py-10">
            <div className="text-center">
              <h2
                id="ucapan-heading"
                className="font-script text-[2.7rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.1rem]"
              >
                {WEDDING_DATA.rsvp.title}
              </h2>
              <p className="mx-auto mt-2 max-w-[320px] text-[13.5px] leading-relaxed text-[#684B50]">
                {WEDDING_DATA.rsvp.subtitle}
              </p>

              {/* Total quiet unboxed metadata */}
              <p className="mt-5 text-xs text-[#73545A] tabular-nums" data-testid="wish-total">
                {summary.total} Ucapan
                {summary.ragu > 0 ? ` · ${summary.ragu} Masih Ragu` : ''}
              </p>

              {/* Sage & Blush attendance summary tiles matching reference */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#E5EFE8] px-3 py-3 text-[#2B553B]">
                  <p className="text-xl font-semibold leading-none tabular-nums" data-testid="count-hadir">
                    {summary.hadir}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hadir</span>
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6E2E6] px-3 py-3 text-[#7D2F3F]">
                  <p
                    className="text-xl font-semibold leading-none tabular-nums"
                    data-testid="count-tidak-hadir"
                  >
                    {summary.tidakHadir}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tidak Hadir</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Validated RSVP & Wish form */}
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="wish-name" className="block text-xs font-medium text-[#5A3D43]">
                  Nama
                </label>
                <input
                  id="wish-name"
                  name="name"
                  type="text"
                  maxLength={WISH_NAME_MAX}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'wish-name-error' : undefined}
                  placeholder="Tulis nama Anda"
                  className="mt-1.5 w-full rounded-lg border border-[#D8B9B0] bg-white px-3.5 py-2.5 text-sm text-[#3D282C] placeholder:text-[#9E8287] focus:border-[#9F4759]"
                />
                {errors.name && (
                  <p id="wish-name-error" role="alert" className="mt-1 text-xs text-[#8D2439]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="wish-message" className="block text-xs font-medium text-[#5A3D43]">
                    Tulis Ucapan &amp; Doa
                  </label>
                  <span className="text-[11px] text-[#7D5C62] tabular-nums">
                    {message.length}/{WISH_MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  id="wish-message"
                  name="message"
                  rows={3}
                  maxLength={WISH_MESSAGE_MAX}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'wish-message-error' : undefined}
                  placeholder="Tuliskan doa dan ucapan hangat untuk kedua mempelai"
                  className="mt-1.5 w-full resize-none rounded-lg border border-[#D8B9B0] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#3D282C] placeholder:text-[#9E8287] focus:border-[#9F4759]"
                />
                {errors.message && (
                  <p id="wish-message-error" role="alert" className="mt-1 text-xs text-[#8D2439]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="wish-attendance" className="block text-xs font-medium text-[#5A3D43]">
                  Konfirmasi Kehadiran
                </label>
                <select
                  id="wish-attendance"
                  name="attendance"
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value as AttendanceStatus)}
                  className="mt-1.5 w-full rounded-lg border border-[#D8B9B0] bg-white px-3.5 py-2.5 text-sm text-[#3D282C] focus:border-[#9F4759]"
                >
                  <option value="hadir">Hadir</option>
                  <option value="tidak_hadir">Tidak Hadir</option>
                  <option value="ragu">Masih Ragu</option>
                </select>
                {errors.attendance && (
                  <p role="alert" className="mt-1 text-xs text-[#8D2439]">
                    {errors.attendance}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9F4759] px-6 py-2.5 text-xs font-medium tracking-[0.06em] text-white shadow-[0_8px_20px_-10px_rgba(128,46,64,0.6)] transition-colors hover:bg-[#863848] active:bg-[#722E3C] whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Kirim Ucapan</span>
              </button>

              {feedback && (
                <p role="status" className="text-center text-xs font-medium text-[#2B553B]">
                  {feedback}
                </p>
              )}
            </form>

            {/* Filter segmented control */}
            <div className="mt-7 border-t border-[#EAD7D2] pt-5">
              <div
                role="group"
                aria-label="Saring daftar ucapan"
                className="grid grid-cols-3 gap-1 rounded-lg bg-[#F5E8E5] p-1"
              >
                {filterOptions.map((option) => {
                  const active = filter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(option.value)}
                      className={`min-h-[34px] cursor-pointer rounded-md px-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#FFFDFC] text-[#3D282C] shadow-xs'
                          : 'text-[#684B50] hover:text-[#3D282C]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              {/* Wish entries list */}
              <div
                data-testid="wish-list"
                className="wish-scroll mt-4 max-h-[340px] divide-y divide-[#EFE0DC] overflow-y-auto pr-1"
              >
                {visibleWishes.length === 0 ? (
                  <p className="py-8 text-center text-xs italic text-[#73545A]">
                    Belum ada ucapan untuk kategori ini.
                  </p>
                ) : (
                  visibleWishes.map((item) => (
                    <article key={item.id} className="py-4 first:pt-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <h3 className="text-sm font-medium text-[#3D282C]">{item.name}</h3>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#73545A]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>{formatRelativeTimeId(item.createdAt, nowMs)}</span>
                        </span>
                      </div>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#684B50]">
                        <AttendanceIcon status={item.attendance} />
                        <span>{formatAttendanceLabel(item.attendance)}</span>
                      </p>
                      <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-[#4F363B]">
                        {item.message}
                      </p>
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <FloralRibbonBand />

      {/* Closing / Penutup */}
      <footer
        id="penutup"
        className="bg-watercolor-blush relative overflow-hidden px-6 pb-20 pt-16 text-center sm:px-10 sm:pb-24 sm:pt-20"
      >
        <Reveal className="mx-auto flex max-w-[400px] flex-col items-center">
          <ScallopedPortraitFrame
            src={WEDDING_DATA.closing.photo}
            alt={WEDDING_DATA.closing.photoAlt}
            imageClassName="object-[50%_18%]"
            sizeClassName="w-[230px] sm:w-[258px]"
          />

          <p className="mt-12 text-[14px] leading-[1.85] text-[#5C4146]">
            {WEDDING_DATA.closing.message}
          </p>

          <p className="mt-4 text-sm font-medium italic text-[#6D3B46]">
            {WEDDING_DATA.closing.salutation}
          </p>

          <OrnamentalDivider compact className="my-5" />

          <p className="text-xs tracking-[0.16em] text-[#7D5C62]">
            {WEDDING_DATA.closing.familyLine}
          </p>
          <p className="mt-1.5 font-script text-[3.1rem] leading-[1.1] text-[#472B31] sm:text-[3.5rem]">
            {WEDDING_DATA.coupleShort}
          </p>
          <p className="mt-2 text-xs text-[#684B50]">{WEDDING_DATA.closing.footerNote}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#E2CBC5] pt-6 text-xs text-[#6F414B]">
            <button
              type="button"
              onClick={() => setLinkModalOpen(true)}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#3D282C] hover:underline whitespace-nowrap"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Buat Link Tamu</span>
            </button>
            <span aria-hidden="true" className="text-[#CFAFA6]">
              ·
            </span>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#3D282C] hover:underline whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Putar Ulang Pembuka</span>
            </button>
          </div>
        </Reveal>
      </footer>

      {linkModalOpen && <GuestLinkModal onClose={() => setLinkModalOpen(false)} />}
    </>
  );
}
