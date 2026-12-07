import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ComicPage {
  id: number;
  label: string;
  src: string;
  alt: string;
}

const COMIC_PAGES: ComicPage[] = [
  {
    id: 1,
    label: 'Portada',
    src: '/assets/aistudio/image_af3ceda3.png',
    alt: 'Portada de la historieta Jicamarca frente a los huaicos: La importancia de la mochila de emergencia',
  },
  {
    id: 2,
    label: 'Páginas 1 – 2',
    src: '/assets/aistudio/image_a66c480c.png',
    alt: 'Historieta páginas 1 y 2: La vida en Jicamarca, aviso de lluvias fuertes y la mochila aún vacía',
  },
  {
    id: 3,
    label: 'Páginas 3 – 4',
    src: '/assets/aistudio/image_f66bceda.png',
    alt: 'Historieta páginas 3 y 4: Evacuación hacia zona segura durante el huaico y lección sobre la mochila',
  },
  {
    id: 4,
    label: 'Páginas 5 – 6',
    src: '/assets/aistudio/image_1ca7d84b.png',
    alt: 'Historieta páginas 5 y 6: Organización vecinal, llegada de ayuda y preparación de la mochila completa',
  },
  {
    id: 5,
    label: 'Contraportada',
    src: '/assets/aistudio/image_e62452b1.png',
    alt: 'Contraportada de la historieta: Los huaicos pueden volver, pero sí podemos prepararnos',
  },
];

export const ComicReader: React.FC = () => {
  const [pageIdx, setPageIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'comic' | 'heyzine'>('comic');

  const currentPage = COMIC_PAGES[pageIdx];

  const handleNextPage = () => {
    setPageIdx((prev) => (prev + 1) % COMIC_PAGES.length);
  };

  const handlePrevPage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPageIdx((prev) => (prev - 1 + COMIC_PAGES.length) % COMIC_PAGES.length);
  };

  return (
    <div
      data-interactive-stop="true"
      className="editorial-card editorial-card-static flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[#25211c] px-4 py-3 text-[#fbf4e4]">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
          <div>
            <p className="font-mono-tabular text-[10px] font-bold uppercase tracking-widest text-[#F2B705]">
              Historieta interactiva
            </p>
            <h3 className="text-sm font-bold leading-tight">
              Jicamarca frente a los huaicos
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setViewMode((m) => (m === 'comic' ? 'heyzine' : 'comic'))}
          className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-[#F2B705] transition hover:bg-white/20"
        >
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
          <span>{viewMode === 'comic' ? 'Ver flipbook web' : 'Ver láminas clicables'}</span>
        </button>
      </div>

      {viewMode === 'heyzine' ? (
        <div className="flex flex-1 flex-col bg-[#1b1815]">
          <iframe
            title="Historieta Jicamarca frente a los huaicos"
            allowFullScreen
            allow="autoplay; fullscreen; clipboard-write"
            scrolling="no"
            style={{ width: '100%', height: '480px', border: '1px solid lightgray' }}
            src="https://heyzine.com/flip-book/42a2feae32.html"
          />
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between bg-[var(--surface-muted)]/60 p-3 sm:p-4">
          <button
            type="button"
            onClick={handleNextPage}
            title="Haz clic para cambiar de página"
            className="group relative flex flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-[#D97724]/50 bg-[#1e1915] shadow-md transition hover:border-[#F2B705]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentPage.id}
                src={currentPage.src}
                alt={currentPage.alt}
                initial={{ opacity: 0, rotateY: -12, scale: 0.98 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 12, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[540px] w-full object-contain"
              />
            </AnimatePresence>

            <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-black/80 px-2.5 py-1 font-mono-tabular text-[11px] font-bold text-[#F2B705] backdrop-blur-xs transition group-hover:bg-[#F2B705] group-hover:text-[#25211c]">
              Clic para pasar página →
            </span>
          </button>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrevPage}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink-primary)] transition hover:border-[#D97724]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <div className="text-center">
              <p className="font-mono-tabular text-xs font-bold text-[var(--ink-primary)]">
                {currentPage.label}
              </p>
              <p className="font-mono-tabular text-[10px] text-[var(--ink-secondary)]">
                Página {pageIdx + 1} de {COMIC_PAGES.length}
              </p>
            </div>

            <button
              type="button"
              onClick={handleNextPage}
              className="inline-flex items-center gap-1 rounded-md bg-[#F2B705] px-2.5 py-1.5 text-xs font-bold text-[#25211c] transition hover:bg-[#e0a904]"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
