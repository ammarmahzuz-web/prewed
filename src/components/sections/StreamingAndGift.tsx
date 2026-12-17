import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Gift,
  MapPin,
  Video,
  X,
} from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { copyTextToClipboard } from '../../utils/clipboard';
import { formatAccountDisplay } from '../../utils/weddingHelpers';
import { OrnamentalDivider, PalaceFloralVignette } from '../Ornaments';
import { Reveal } from '../Reveal';

function LiveStreamModal({ onClose }: { onClose: () => void }) {
  const { streaming } = WEDDING_DATA;
  const [copied, setCopied] = useState(false);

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
    const ok = await copyTextToClipboard(streaming.streamUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="livestream-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231518]/70 px-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="porcelain-card relative w-full max-w-[400px] rounded-2xl px-6 py-7 text-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela live streaming"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#684B50] transition-colors hover:bg-[#F3E2DF] hover:text-[#3D282C]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E4E7] text-[#8E3F50]">
          <Video className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3
          id="livestream-modal-title"
          className="mt-3 font-script text-[2.3rem] leading-tight text-[#472B31]"
        >
          {streaming.title}
        </h3>
        <p className="mt-1 text-xs text-[#7D5C62]">
          {streaming.platform} · {streaming.dayDate}
        </p>
        <p className="mt-1 text-sm font-medium text-[#3D282C]">{streaming.timeLabel}</p>

        <p className="mt-4 text-[13.5px] leading-relaxed text-[#684B50]">
          Tautan siaran akan aktif 15 menit sebelum prosesi Akad Nikah dimulai.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={streaming.streamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#9F4759] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#863848] whitespace-nowrap"
          >
            <span>Buka {streaming.platform}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4B2A9] bg-[#FFFDFC] px-5 py-2 text-xs font-medium text-[#7D3A49] transition-colors hover:bg-[#F8ECEA] whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Tautan tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Salin tautan siaran</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function StreamingAndGift() {
  const { streaming, gift } = WEDDING_DATA;
  const [streamOpen, setStreamOpen] = useState(false);
  const [giftExpanded, setGiftExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyValue = async (id: string, value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2400);
    }
  };

  return (
    <section
      id="gift"
      aria-label="Live Streaming dan Wedding Gift"
      className="bg-watercolor-blush relative overflow-hidden px-5 py-16 text-center sm:px-9 sm:py-20"
    >
      {/* Live Streaming block */}
      <Reveal className="mx-auto max-w-[390px]">
        <h2 className="font-script text-[2.75rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.15rem]">
          {streaming.title}
        </h2>
        <OrnamentalDivider compact className="my-3.5" />
        <p className="text-[14px] leading-[1.8] text-[#5C4146]">{streaming.description}</p>
        <p className="mt-4 text-sm font-medium text-[#3D282C]">{streaming.dayDate}</p>
        <p className="mt-0.5 text-xs text-[#684B50]">
          {streaming.timeLabel} · {streaming.platform}
        </p>

        <button
          type="button"
          onClick={() => setStreamOpen(true)}
          className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9F4759] px-7 py-2.5 text-xs font-medium tracking-[0.06em] text-white shadow-[0_8px_20px_-8px_rgba(128,46,64,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#863848] whitespace-nowrap"
        >
          <Video className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{streaming.buttonLabel}</span>
        </button>
      </Reveal>

      <PalaceFloralVignette className="mx-auto mt-12 max-w-[390px]" />

      {/* Wedding Gift porcelain card */}
      <Reveal className="mx-auto mt-3 max-w-[440px]">
        <div className="porcelain-card rounded-2xl px-6 py-9 sm:px-8 sm:py-10">
          <h2 className="font-script text-[2.7rem] leading-[1.12] font-normal text-[#472B31] text-balance sm:text-[3.1rem]">
            {gift.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[340px] text-[13.5px] leading-[1.8] text-[#5C4146]">
            {gift.description}
          </p>

          <button
            type="button"
            aria-expanded={giftExpanded}
            aria-controls="wedding-gift-details"
            onClick={() => setGiftExpanded((prev) => !prev)}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9F4759] px-7 py-2.5 text-xs font-medium tracking-[0.06em] text-white shadow-[0_8px_20px_-8px_rgba(128,46,64,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#863848] whitespace-nowrap"
          >
            <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{giftExpanded ? 'Tutup Detail Hadiah' : 'Kirim Hadiah'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                giftExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {giftExpanded && (
            <div
              id="wedding-gift-details"
              className="mt-7 divide-y divide-[#EAD7D2] border-t border-[#EAD7D2] pt-2 text-center"
            >
              {gift.accounts.map((account) => {
                const isCopied = copiedId === account.id;
                return (
                  <div key={account.id} className="py-5">
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#8B4352]">
                      {account.bankName}
                    </p>
                    <p className="mt-1.5 text-xl font-medium tracking-wider text-[#3D282C] tabular-nums">
                      {formatAccountDisplay(account.accountNumber)}
                    </p>
                    <p className="mt-1 text-xs text-[#684B50]">a.n. {account.accountHolder}</p>
                    <button
                      type="button"
                      onClick={() => handleCopyValue(account.id, account.accountNumber)}
                      aria-label={`Salin nomor rekening ${account.bankName}`}
                      className="mt-3.5 inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D4B2A9] bg-[#FAF0EE] px-4 py-1.5 text-xs font-medium text-[#7D3A49] transition-colors hover:border-[#9F4759] hover:bg-[#9F4759] hover:text-white whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Salin Nomor</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              {/* Physical gift delivery address */}
              <div className="pb-1 pt-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#8B4352]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kirim Kado Fisik</span>
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#3D282C]">
                  {gift.shipping.recipient}
                </p>
                <p className="mx-auto mt-1 max-w-[290px] text-xs leading-relaxed text-[#684B50]">
                  {gift.shipping.address}
                </p>
                <p className="mt-1 text-xs text-[#684B50] tabular-nums">{gift.shipping.phone}</p>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyValue(
                      'shipping',
                      `${gift.shipping.recipient} — ${gift.shipping.address} (${gift.shipping.phone})`,
                    )
                  }
                  className="mt-3.5 inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D4B2A9] bg-[#FAF0EE] px-4 py-1.5 text-xs font-medium text-[#7D3A49] transition-colors hover:border-[#9F4759] hover:bg-[#9F4759] hover:text-white whitespace-nowrap"
                >
                  {copiedId === 'shipping' ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Alamat tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>

      {streamOpen && <LiveStreamModal onClose={() => setStreamOpen(false)} />}
    </section>
  );
}
