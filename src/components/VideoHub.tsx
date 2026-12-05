import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  Film,
  FolderOpen,
  MapPin,
  Newspaper,
  Play,
  Search,
} from 'lucide-react';
import {
  EXTERNAL_RESOURCES,
  MEDIA_ASSETS,
  VIDEOS,
  VideoCategory,
  VideoEntry,
} from '../data/webdocData';

type FilterTab = 'todos' | VideoCategory | 'archivos';

export const VideoHub: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('todos');
  const [query, setQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoEntry>(VIDEOS[0]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredVideos = useMemo(() => {
    if (filter === 'archivos') return [];
    return VIDEOS.filter((v) => {
      const matchesCat = filter === 'todos' || v.category === filter;
      const matchesQuery =
        !normalizedQuery ||
        v.title.toLowerCase().includes(normalizedQuery) ||
        v.question.toLowerCase().includes(normalizedQuery) ||
        v.description.toLowerCase().includes(normalizedQuery) ||
        v.categoryLabel.toLowerCase().includes(normalizedQuery);
      return matchesCat && matchesQuery;
    });
  }, [filter, normalizedQuery]);

  const filteredResources = useMemo(() => {
    if (filter === 'testimonios' || filter === 'especialista') return [];
    return EXTERNAL_RESOURCES.filter((r) => {
      if (!normalizedQuery) return true;
      return (
        r.title.toLowerCase().includes(normalizedQuery) ||
        r.description.toLowerCase().includes(normalizedQuery) ||
        r.categoryLabel.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'todos', label: 'Todo el archivo', count: VIDEOS.length + EXTERNAL_RESOURCES.length },
    {
      id: 'testimonios',
      label: 'Testimonios 2023',
      count: VIDEOS.filter((v) => v.category === 'testimonios').length,
    },
    {
      id: 'especialista',
      label: 'Especialista y mochila',
      count: VIDEOS.filter((v) => v.category === 'especialista').length,
    },
    {
      id: 'archivos',
      label: 'Drive, prensa y mapa',
      count: EXTERNAL_RESOURCES.length,
    },
  ];

  const getResourceIcon = (cat: string) => {
    if (cat === 'drive') return <FolderOpen className="h-4 w-4 text-[#D97724]" aria-hidden="true" />;
    if (cat === 'prensa') return <Newspaper className="h-4 w-4 text-[#8B6247]" aria-hidden="true" />;
    return <MapPin className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />;
  };

  return (
    <div className="space-y-6">
      {/* Category Filter + Search Bar */}
      <div className="editorial-card flex flex-col gap-4 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categorías de videos y recursos">
          {tabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'bg-[#F2B705] text-[#25211c]'
                    : 'bg-[var(--surface-muted)] text-[var(--ink-primary)] hover:opacity-85'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono-tabular text-xs opacity-75">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full sm:w-64">
          <span className="sr-only">Buscar en videos y recursos</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-secondary)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar por tema o palabra..."
            className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--surface-page)] py-2 pr-3 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:border-[#D97724] focus:outline-none"
          />
        </label>
      </div>

      {/* Theater Video Player + Playlist when showing video categories */}
      {filteredVideos.length > 0 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="editorial-card overflow-hidden rounded-xl lg:col-span-7">
            <div className="aspect-video w-full bg-[#1a1714]">
              <iframe
                key={activeVideo.youtubeId}
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                title={activeVideo.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="space-y-2 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                  {activeVideo.categoryLabel} · {activeVideo.orderLabel}
                </span>
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B6247] underline underline-offset-4 hover:text-[#D97724] dark:text-[#F2B705]"
                >
                  <span>Abrir en YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <h4 className="text-xl font-bold leading-snug">{activeVideo.title}</h4>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeVideo.description}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 lg:col-span-5">
            <div className="flex items-center gap-2 px-1">
              <Film className="h-4 w-4 text-[#D97724]" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[var(--ink-secondary)]">
                Videos en esta categoría ({filteredVideos.length})
              </span>
            </div>
            {filteredVideos.map((vid) => {
              const selected = activeVideo.id === vid.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition ${
                    selected
                      ? 'border-[#D97724] bg-[#F2B705]/20 dark:bg-[#F2B705]/15'
                      : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[#B78B62]'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                      selected
                        ? 'bg-[#F2B705] text-[#25211c]'
                        : 'bg-[var(--surface-muted)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#8B6247] dark:text-[#F2B705]">
                      {vid.categoryLabel} · {vid.orderLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-bold leading-snug">{vid.title}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-secondary)]">
                      {vid.question}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Drive, Press, Map Resources + Archive Photo */}
      {filteredResources.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[var(--ink-secondary)]">
            Carpetas Drive, prensa y ubicación ({filteredResources.length})
          </h4>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card group flex flex-col justify-between rounded-xl p-5 transition hover:border-[#D97724]"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {getResourceIcon(res.category)}
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
                      {res.categoryLabel}
                    </span>
                  </div>
                  <h5 className="text-lg font-bold leading-snug group-hover:text-[#D97724]">
                    {res.title}
                  </h5>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {res.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#8B6247] dark:text-[#F2B705]">
                  <span>{res.actionLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </a>
            ))}

            {/* 27.jpg Documentary Field Frame */}
            <figure className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#25211c] shadow-sm md:col-span-2 lg:col-span-2">
              <img
                src={MEDIA_ASSETS.archiveFeaturePhoto}
                alt="Registro documental del territorio en Jicamarca, San Antonio de Chaclla"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full max-h-[260px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <figcaption className="absolute right-4 bottom-3 left-4 flex flex-wrap items-end justify-between gap-2 text-[#fbf4e4]">
                <div>
                  <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#F2B705]">
                    Archivo documental · Campo
                  </span>
                  <p className="text-sm font-semibold">
                    Recorrido territorial y memoria vecinal en Anexo 22, El Valle.
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      )}

      {filteredVideos.length === 0 && filteredResources.length === 0 && (
        <div className="editorial-card rounded-xl p-8 text-center">
          <p className="text-base font-semibold">
            No encontramos videos ni archivos que coincidan con «{query}».
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('todos');
            }}
            className="mt-3 rounded-md bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#25211c]"
          >
            Mostrar todo el archivo
          </button>
        </div>
      )}
    </div>
  );
};
