import React, { useState } from 'react';
import { ExternalLink, MessageSquareQuote, Play, StickyNote } from 'lucide-react';
import { MEDIA_ASSETS, VIDEOS } from '../data/webdocData';
import { BrigadaAvatar } from './BrigadaAvatar';

const TESTIMONIAL_VIDEOS = VIDEOS.filter((v) => v.category === 'testimonios');

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({
    'testimonio-1': true,
  });

  const current = TESTIMONIAL_VIDEOS[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    const chosen = TESTIMONIAL_VIDEOS[idx];
    setUnlockedIds((prev) => ({ ...prev, [chosen.id]: true }));
  };

  return (
    <div className="space-y-6">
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
              onClick={() => handleSelect(idx)}
              className={`flex flex-col items-start gap-1.5 rounded-lg border p-3.5 text-left transition ${
                active
                  ? 'border-[#D97724] bg-[#F2B705] text-[#25211c] shadow-sm'
                  : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[#B78B62]'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                  {item.orderLabel}
                </span>
                <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </div>
              <span className="line-clamp-2 text-sm font-bold leading-snug">
                {item.question}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Player + Question + Avatar Post-it */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="editorial-card overflow-hidden rounded-xl lg:col-span-7">
          <div className="border-b border-[var(--border-hairline)] bg-[var(--surface-muted)] px-5 py-3.5">
            <div className="flex items-center gap-2 text-[#8B6247] dark:text-[#F2B705]">
              <MessageSquareQuote className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest">
                {current.orderLabel} · Pregunta guía
              </span>
            </div>
            <h3 className="mt-1 text-xl font-bold leading-snug sm:text-2xl">
              {current.question}
            </h3>
          </div>

          <div className="aspect-video w-full bg-[#1e1b18]">
            <iframe
              key={current.youtubeId}
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?rel=0`}
              title={`${current.orderLabel}: ${current.title}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm">
            <p className="font-semibold">{current.title}</p>
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#8B6247] underline underline-offset-4 hover:text-[#D97724] dark:text-[#F2B705]"
            >
              <span>Ver en YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="editorial-card overflow-hidden rounded-xl">
            <div className="p-5">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                Contexto del relato
              </p>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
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
              <p className="absolute right-3 bottom-2.5 left-3 font-mono-tabular text-[11px] font-medium tracking-wide text-[#fbf4e4]">
                Memoria fotográfica · Anexo 22, El Valle (Jicamarca)
              </p>
            </div>
          </div>

          {/* Post-it revealed after selecting testimonial */}
          <div className="postit-note rounded-xl p-5">
            <div className="mb-2 flex items-center gap-2 text-[#8B6247] dark:text-[#F2B705]">
              <StickyNote className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                Nota post-it · Comprensión comunitaria
              </span>
            </div>
            <div className="flex items-center gap-4">
              <BrigadaAvatar pose={current.avatarPose} size="sm" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <h4 className="text-lg font-bold leading-snug">{current.postItTitle}</h4>
                <p className="text-sm leading-relaxed text-[#463f37] dark:text-[#e4d7be]">
                  {current.postItBody}
                </p>
              </div>
            </div>
            <p className="mt-3 border-t border-[#e0c76b]/70 pt-2 font-mono-tabular text-xs text-[#6e5e49] dark:border-[#6e5a23] dark:text-[#c9b99b]">
              Testimonios explorados: {Object.keys(unlockedIds).length} / {TESTIMONIAL_VIDEOS.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
