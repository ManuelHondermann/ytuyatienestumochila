import React, { useState } from 'react';
import { MessageSquareQuote, Play, StickyNote } from 'lucide-react';
import { MEDIA_ASSETS, VIDEOS } from '../data/webdocData';
import { BrigadaAvatar } from './BrigadaAvatar';
import { NativeVideoPlayer } from './NativeVideoPlayer';

const TESTIMONIAL_VIDEOS = VIDEOS.filter((v) => v.category === 'testimonios');

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlayCurrent, setAutoPlayCurrent] = useState(false);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({
    'testimonio-1': true,
  });

  const current = TESTIMONIAL_VIDEOS[activeIndex];

  const handleSelect = (idx: number, shouldAutoPlay = true) => {
    setActiveIndex(idx);
    setAutoPlayCurrent(shouldAutoPlay);
    const chosen = TESTIMONIAL_VIDEOS[idx];
    setUnlockedIds((prev) => ({ ...prev, [chosen.id]: true }));
  };

  const handleVideoEnded = () => {
    const nextIndex = (activeIndex + 1) % TESTIMONIAL_VIDEOS.length;
    handleSelect(nextIndex, true);
  };

  return (
    <div data-interactive-stop="true" className="space-y-5">
      {/* Question / Testimony Selector */}
      <div
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        role="tablist"
        aria-label="Preguntas de testimonios de Jicamarca"
      >
        {TESTIMONIAL_VIDEOS.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelect(idx, true)}
              className={`hover-zoom-card flex flex-col items-start gap-1 rounded-lg border p-3 text-left ${
                active
                  ? 'border-[#D97724] bg-[#F2B705] text-[#25211c] shadow-sm'
                  : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[#B78B62]'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest">
                  {item.orderLabel}
                </span>
                <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </div>
              <span className="line-clamp-2 text-xs font-bold leading-snug sm:text-sm">
                {item.question}
              </span>
            </button>
          );
        })}
      </div>

      {/* Prominent Video Stage (8 cols) + Compact Side Context (4 cols) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="editorial-card editorial-card-static overflow-hidden rounded-xl lg:col-span-8">
          <div className="border-b border-[var(--border-hairline)] bg-[var(--surface-muted)] px-5 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[#8B6247] dark:text-[#F2B705]">
              <div className="flex items-center gap-2">
                <MessageSquareQuote className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest">
                  {current.orderLabel} · Pregunta guía
                </span>
              </div>
              <span className="font-mono-tabular text-[11px] font-semibold text-[var(--ink-secondary)]">
                Reproducción continua automática
              </span>
            </div>
            <h3 className="mt-1 text-lg font-bold leading-snug sm:text-2xl">
              {current.question}
            </h3>
          </div>

          <div className="aspect-video w-full bg-[#1e1b18]">
            <NativeVideoPlayer
              key={current.id}
              src={current.localVideo}
              driveFileId={current.driveFileId}
              poster={MEDIA_ASSETS.cap2HeaderBg}
              title={`${current.orderLabel}: ${current.title}`}
              autoPlay={autoPlayCurrent}
              onEnded={handleVideoEnded}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
            <p className="font-semibold">{current.title}</p>
            <span className="font-mono-tabular text-xs font-medium text-[var(--ink-secondary)]">
              Archivo documental · Anexo 22, El Valle
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          <div className="editorial-card overflow-hidden rounded-xl">
            <div className="p-4">
              <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                Contexto del relato
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {current.description}
              </p>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden border-t border-[var(--border-hairline)] bg-[#25211c]">
              <img
                src={MEDIA_ASSETS.cap2ContextPhoto}
                alt="Registro visual de la comunidad en Jicamarca tras el descenso del huaico"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <p className="absolute right-3 bottom-2 left-3 font-mono-tabular text-[10px] font-medium tracking-wide text-[#fbf4e4]">
                Memoria fotográfica · Anexo 22, El Valle
              </p>
            </div>
          </div>

          {/* Post-it revealed after selecting testimonial */}
          <div className="postit-note rounded-xl p-4">
            <div className="mb-1.5 flex items-center gap-2 text-[#8B6247] dark:text-[#F2B705]">
              <StickyNote className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest">
                Nota post-it · Comprensión comunitaria
              </span>
            </div>
            <div className="flex items-center gap-3">
              <BrigadaAvatar pose={current.avatarPose} size="sm" />
              <div className="min-w-0 flex-1 space-y-1">
                <h4 className="text-base font-bold leading-snug">{current.postItTitle}</h4>
                <p className="text-xs leading-relaxed text-[#463f37] dark:text-[#e4d7be] sm:text-sm">
                  {current.postItBody}
                </p>
              </div>
            </div>
            <p className="mt-2.5 border-t border-[#e0c76b]/70 pt-2 font-mono-tabular text-[11px] text-[#6e5e49] dark:border-[#6e5a23] dark:text-[#c9b99b]">
              Testimonios explorados: {Object.keys(unlockedIds).length} / {TESTIMONIAL_VIDEOS.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
