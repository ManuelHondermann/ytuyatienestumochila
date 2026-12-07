import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  MapPin,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { NativeVideoPlayer } from './NativeVideoPlayer';

type PinCategory = 'todos' | 'testimonios' | 'rutas' | 'fotos';

interface PadletPinItem {
  id: string;
  category: Exclude<PinCategory, 'todos'>;
  tag: 'TESTIMONIO' | 'RUTA DE EVACUACIÓN' | 'RUTAS DE EVACUACIÓN' | 'FOTOS';
  theme: 'pink' | 'green' | 'yellow';
  pinColor: 'red' | 'green' | 'orange';
  locationShort: string;
  locationFull: string;
  subtitle?: string;
  body: string;
  thumbnail: string;
  videoSrc?: string;
  driveFileId?: string;
  xPct: number;
  yPct: number;
}

const MAP_ASPECT_RATIO = 1600 / 943;

const PADLET_ITEMS: PadletPinItem[] = [
  {
    id: 'pin-1',
    category: 'testimonios',
    tag: 'TESTIMONIO',
    theme: 'pink',
    pinColor: 'red',
    locationShort: '429W+XGP, San Antonio de Chacll...',
    locationFull: '429W+XGP, San Antonio de Chaclla 15449, Perú',
    subtitle: 'Testimonios de la población de Jicamarca - San Antonio Chaclla',
    body: 'Vecinas y vecinos con más de 15 y 20 años viviendo en Jicamarca (San Antonio de Chaclla) relatan cómo las lluvias constantes y una bajada leve el día anterior ocultaron la magnitud real del desastre. Testimonios sobre por qué nunca debemos subestimar las primeras señales de alerta en la quebrada.',
    thumbnail: '/images/padlet/pin-4.jpg',
    videoSrc: '/videos/testimonio-1.mp4',
    driveFileId: '1kMQ2ChRZ7jMNpN_jkKEBCJIe_PCH_RJr',
    xPct: 57.92,
    yPct: 15.75,
  },
  {
    id: 'pin-2',
    category: 'rutas',
    tag: 'RUTA DE EVACUACIÓN',
    theme: 'green',
    pinColor: 'green',
    locationShort: '429W+4C5, Las Palomas, San Anto...',
    locationFull: '429W+4C5, Las Palomas, San Antonio de Chaclla 15449, Perú',
    subtitle: 'PASAJE',
    body: 'Prioriza la altura, ante lluvias intensas o huaicos, busca siempre zonas altas y aléjate de cauces y quebradas, aunque parezcan secas.',
    thumbnail: '/images/padlet/pin-2.jpg',
    xPct: 47.82,
    yPct: 54.8,
  },
  {
    id: 'pin-3',
    category: 'rutas',
    tag: 'RUTAS DE EVACUACIÓN',
    theme: 'green',
    pinColor: 'green',
    locationShort: '428V+GW, San Antonio de Chaclla...',
    locationFull: '428V+GW, San Antonio de Chaclla 15449, Perú',
    subtitle: 'PASAJE',
    body: 'Si evacuas, usa zapatillas o botas cerradas con buena suela; el lodo y las piedras vuelven peligrosas las sandalias.',
    thumbnail: '/images/padlet/pin-3.jpg',
    xPct: 45.68,
    yPct: 54.03,
  },
  {
    id: 'pin-4',
    category: 'testimonios',
    tag: 'TESTIMONIO',
    theme: 'pink',
    pinColor: 'red',
    locationShort: '429W+H64, Av. Andres Avelino Ca...',
    locationFull: '429W+H64, Av. Andres Avelino Caceres, San Antonio de Chaclla 15449, Perú',
    subtitle: 'Testimonios de la población de Jicamarca - San Antonio Chaclla',
    body: 'Cerca de la 1:00 p. m., el ruido de las lluvias y el aviso de los vecinos del cerro marcaron segundos decisivos para salvar la vida. Pobladores de la zona narran la desesperación de huir hacia las partes altas, el derrumbe de sus paredes y el dolor de perder su hogar, sus pertenencias y sus animales en cuestión de minutos.',
    thumbnail: '/images/padlet/pin-1.jpg',
    videoSrc: '/videos/testimonio-2.mp4',
    driveFileId: '10DPwbKoGqESDK4fw-DFRIx7PDRNLuoxa',
    xPct: 50.7,
    yPct: 35.15,
  },
  {
    id: 'pin-5',
    category: 'fotos',
    tag: 'FOTOS',
    theme: 'yellow',
    pinColor: 'orange',
    locationShort: '428V+GW, San Antonio de Chaclla...',
    locationFull: '428V+GW, San Antonio de Chaclla 15449, Perú',
    body: 'Recorre esta ruta en un día normal para que no te tome por sorpresa los desniveles u obstáculos para llegar.',
    thumbnail: '/images/padlet/pin-5.jpg',
    xPct: 49.57,
    yPct: 71.82,
  },
  {
    id: 'pin-6',
    category: 'fotos',
    tag: 'FOTOS',
    theme: 'yellow',
    pinColor: 'orange',
    locationShort: 'Centro De Salud El Valle, San An...',
    locationFull: 'Centro De Salud El Valle, San Antonio de Chaclla 15449, Perú',
    body: 'Los sacos con arena ayudan a desviar agua y lodo, pero no detienen un huaico fuerte. Úsalos de forma preventiva. Si el flujo ya está bajando, deja todo y evacúa hacia una zona alta.',
    thumbnail: '/images/padlet/pin-6.jpg',
    xPct: 57.36,
    yPct: 11.05,
  },
  {
    id: 'pin-7',
    category: 'fotos',
    tag: 'FOTOS',
    theme: 'yellow',
    pinColor: 'orange',
    locationShort: '428V+GW, San Antonio de Chaclla...',
    locationFull: '428V+GW, San Antonio de Chaclla 15449, Perú',
    body: 'Abrir una zanja de desvío y reforzar el borde hacia las viviendas con sacos de arena ayuda a canalizar el agua de lluvia y evitar que ingrese a las casas. Para que funcione, es clave descolmatarla con frecuencia.',
    thumbnail: '/images/padlet/pin-7.jpg',
    xPct: 43.47,
    yPct: 72.08,
  },
  {
    id: 'pin-8',
    category: 'fotos',
    tag: 'FOTOS',
    theme: 'yellow',
    pinColor: 'orange',
    locationShort: 'Av. Andres Avelino Caceres, San...',
    locationFull: 'Av. Andres Avelino Caceres, San Antonio de Chaclla 15449, Perú',
    body: 'Los estudiantes están de salida. El camino diario hacia el colegio atraviesa vías sin asfaltar y tramos protegidos con sacos de arena.',
    thumbnail: '/images/padlet/pin-8.jpg',
    xPct: 52.21,
    yPct: 26.51,
  },
  {
    id: 'pin-9',
    category: 'testimonios',
    tag: 'TESTIMONIO',
    theme: 'pink',
    pinColor: 'red',
    locationShort: 'Av. Andres Avelino Caceres, San...',
    locationFull: 'Av. Andres Avelino Caceres, San Antonio de Chaclla 15449, Perú',
    subtitle: 'Testimonios de la población de Jicamarca - San Antonio Chaclla',
    body: 'Tras el paso del huaico, la rotura de tuberías dejó a las familias sin agua ni gas, obligándolas a cocinar con leña. Mientras el apoyo estatal tardaba en llegar, vecinos y voluntarios de otras zonas se organizaron para acercar camas, comida preparada, agua y víveres básicos a quienes más lo necesitaban.',
    thumbnail: '/images/padlet/pin-9.jpg',
    videoSrc: '/videos/testimonio-4.mp4',
    driveFileId: '1ZQ_IZEwc9f4n3S6WltcRnHeNkVSvtsdj',
    xPct: 46.38,
    yPct: 61.9,
  },
  {
    id: 'pin-10',
    category: 'testimonios',
    tag: 'TESTIMONIO',
    theme: 'pink',
    pinColor: 'red',
    locationShort: '428V+8CF, Los Perdicos, San Anto...',
    locationFull: '428V+8CF, Los Perdicos, San Antonio de Chaclla 15449, Perú',
    subtitle: 'Testimonios de la población de Jicamarca - San Antonio Chaclla',
    body: 'Tras perderlo todo en el huaico anterior, las familias de Jicamarca hoy se anticipan a las lluvias. Almacenan víveres secos, abren zanjas, colocan sacos de arena en sus puertas y arman mochilas de emergencia. Aunque todavía hay brechas en la preparación, el aprendizaje es claro. El tener una ruta de salida definida y priorizar la vida sobre lo material.',
    thumbnail: '/images/padlet/pin-10.jpg',
    videoSrc: '/videos/testimonio-3.mp4',
    driveFileId: '104g1Zgro8zkvQeNs5ozuM2WOAq_T1qSg',
    xPct: 42.13,
    yPct: 82.15,
  },
];

const CATEGORY_FILTERS: { id: PinCategory; label: string; dotClass?: string; count: number }[] = [
  { id: 'todos', label: 'Todos', count: PADLET_ITEMS.length },
  {
    id: 'testimonios',
    label: 'Testimonios',
    dotClass: 'bg-[#ef4444]',
    count: PADLET_ITEMS.filter((p) => p.category === 'testimonios').length,
  },
  {
    id: 'rutas',
    label: 'Rutas',
    dotClass: 'bg-[#22c55e]',
    count: PADLET_ITEMS.filter((p) => p.category === 'rutas').length,
  },
  {
    id: 'fotos',
    label: 'Fotos',
    dotClass: 'bg-[#f97316]',
    count: PADLET_ITEMS.filter((p) => p.category === 'fotos').length,
  },
];

const TeardropPinSvg: React.FC<{ color: PadletPinItem['pinColor']; isActive: boolean }> = ({
  color,
  isActive,
}) => {
  const fillHex =
    color === 'green' ? '#22c55e' : color === 'red' ? '#ef4444' : '#f97316';

  return (
    <svg
      viewBox="0 0 32 42"
      aria-hidden="true"
      className={`h-9 w-7 drop-shadow-[0_4px_6px_rgba(0,0,0,0.48)] transition-all duration-200 ${
        isActive
          ? 'scale-125 drop-shadow-[0_0_10px_rgba(242,183,5,0.9)]'
          : 'group-hover:scale-110'
      }`}
    >
      <path
        d="M16 1.5C7.99 1.5 1.5 7.99 1.5 16c0 10.22 12.14 22.1 13.79 23.66a1.05 1.05 0 0 0 1.42 0C18.36 38.1 30.5 26.22 30.5 16 30.5 7.99 24.01 1.5 16 1.5Z"
        fill={fillHex}
        stroke="#171717"
        strokeWidth="2.4"
      />
      <circle cx="16" cy="15.5" r="4.6" fill="#171717" />
    </svg>
  );
};

export const PadletJicamarcaMap: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originPanX: number;
    originPanY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originPanX: 0,
    originPanY: 0,
  });

  const [categoryFilter, setCategoryFilter] = useState<PinCategory>('todos');
  const [activePinId, setActivePinId] = useState<string>(PADLET_ITEMS[0].id);
  const [popupOpen, setPopupOpen] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [stageDims, setStageDims] = useState<{ w: number; h: number }>({ w: 1020, h: 600 });

  const filteredItems = useMemo(
    () =>
      categoryFilter === 'todos'
        ? PADLET_ITEMS
        : PADLET_ITEMS.filter((item) => item.category === categoryFilter),
    [categoryFilter]
  );

  const selectedIndex = useMemo(() => {
    const idx = filteredItems.findIndex((p) => p.id === activePinId);
    return idx >= 0 ? idx : 0;
  }, [filteredItems, activePinId]);

  const selected = filteredItems[selectedIndex] ?? PADLET_ITEMS[0];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageDims({ w: rect.width, h: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const planeDims = useMemo(() => {
    const { w, h } = stageDims;
    if (w / h >= MAP_ASPECT_RATIO) {
      return { planeW: w, planeH: w / MAP_ASPECT_RATIO };
    }
    return { planeW: h * MAP_ASPECT_RATIO, planeH: h };
  }, [stageDims]);

  const clampPan = useCallback(
    (nextX: number, nextY: number, targetZoom: number) => {
      const maxX = Math.max(0, (planeDims.planeW * targetZoom - stageDims.w) / 2);
      const maxY = Math.max(0, (planeDims.planeH * targetZoom - stageDims.h) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    [planeDims, stageDims]
  );

  const focusPinOnStage = useCallback(
    (item: PadletPinItem, targetZoom: number) => {
      if (targetZoom <= 1.02) {
        setPan({ x: 0, y: 0 });
        return;
      }
      const offsetX = -((item.xPct - 50) / 100) * planeDims.planeW * targetZoom;
      const offsetY = -((item.yPct - 50) / 100) * planeDims.planeH * targetZoom;
      const desktopCardBias = stageDims.w >= 640 ? stageDims.w * 0.14 : 0;
      setPan(clampPan(offsetX + desktopCardBias, offsetY, targetZoom));
    },
    [clampPan, planeDims, stageDims.w]
  );

  const selectPin = useCallback(
    (item: PadletPinItem, openCard = true) => {
      setActivePinId(item.id);
      if (openCard) setPopupOpen(true);
      if (zoom > 1.05) {
        focusPinOnStage(item, zoom);
      }
    },
    [focusPinOnStage, zoom]
  );

  const handleCategoryChange = (cat: PinCategory) => {
    setCategoryFilter(cat);
    const nextList =
      cat === 'todos' ? PADLET_ITEMS : PADLET_ITEMS.filter((p) => p.category === cat);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activePinId)) {
      selectPin(nextList[0], true);
    }
  };

  const handleZoomChange = (delta: number) => {
    const nextZoom = Math.max(1, Math.min(2.6, Number((zoom + delta).toFixed(2))));
    setZoom(nextZoom);
    if (nextZoom === 1) {
      setPan({ x: 0, y: 0 });
    } else {
      focusPinOnStage(selected, nextZoom);
    }
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleStepModal = useCallback(
    (direction: -1 | 1) => {
      if (filteredItems.length <= 1) return;
      const nextIdx = (selectedIndex + direction + filteredItems.length) % filteredItems.length;
      const nextItem = filteredItems[nextIdx];
      selectPin(nextItem, true);
    },
    [filteredItems, selectPin, selectedIndex]
  );

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      } else if (e.key === 'ArrowRight') {
        handleStepModal(1);
      } else if (e.key === 'ArrowLeft') {
        handleStepModal(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, handleStepModal]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, video, iframe, a')) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originPanX: pan.x,
      originPanY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStateRef.current.moved = true;
    }
    setPan(clampPan(dragStateRef.current.originPanX + dx, dragStateRef.current.originPanY + dy, zoom));
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const cardThemeClass =
    selected.theme === 'pink'
      ? 'bg-[#ffe3e3] text-[#1f1a17] border-[#f4b6bc]'
      : selected.theme === 'green'
      ? 'bg-[#dffce0] text-[#16291b] border-[#9be3a8]'
      : 'bg-[#fff4c2] text-[#241f14] border-[#eed474]';

  const pinBadgeClass = (color: PadletPinItem['pinColor']) =>
    color === 'green'
      ? 'bg-[#22c55e]'
      : color === 'red'
      ? 'bg-[#ef4444]'
      : 'bg-[#f97316]';

  const pinScaleCompensation = 1 / Math.sqrt(zoom);

  return (
    <div
      data-interactive-stop="true"
      className="editorial-card editorial-card-static overflow-hidden rounded-2xl border border-[#24344d]"
    >
      {/* Padlet Navy Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0f1c36] px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <img
            src="/images/padlet/pin-2.jpg"
            alt="Vista territorial de Jicamarca"
            className="h-9 w-12 rounded-sm border border-white/25 object-cover"
          />
          <div>
            <h3 className="font-serif text-base font-bold tracking-wide sm:text-lg">
              JICAMARCA EN ACCIÓN
            </h3>
            <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#cbd5e1]">
              Mapa interactivo de testimonios, fotos y rutas de evacuación
            </p>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_FILTERS.map((filter) => {
            const active = categoryFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleCategoryChange(filter.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-[#F2B705] text-[#1a1714] shadow-xs'
                    : 'bg-white/10 text-[#e2e8f0] hover:bg-white/20'
                }`}
              >
                {filter.dotClass && (
                  <span
                    className={`h-2 w-2 rounded-full border border-black/40 ${filter.dotClass}`}
                    aria-hidden="true"
                  />
                )}
                <span>{filter.label}</span>
                <span className={`font-mono-tabular text-[10px] ${active ? 'opacity-80' : 'opacity-65'}`}>
                  ({filter.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Satellite Map Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative flex h-[560px] w-full select-none items-center justify-center overflow-hidden bg-[#2b2520] sm:h-[630px] ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {/* Exact Aspect-Locked Map Plane + Pins */}
        <motion.div
          initial={false}
          animate={{
            width: planeDims.planeW,
            height: planeDims.planeH,
            x: pan.x,
            y: pan.y,
            scale: zoom,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="relative shrink-0 origin-center"
        >
          <img
            src="/images/jicamarca-clean-satellite.jpg"
            alt="Vista satelital de Jicamarca en San Antonio de Chaclla"
            draggable={false}
            className="pointer-events-none h-full w-full object-fill"
          />

          {/* Subtle top/bottom vignette for pin legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"
          />

          {/* Interactive Teardrop Markers */}
          {filteredItems.map((item) => {
            const isActive = item.id === selected.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={false}
                animate={{
                  left: `${item.xPct}%`,
                  top: `${item.yPct}%`,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragStateRef.current.moved) return;
                  selectPin(item, true);
                }}
                aria-label={`${item.tag} — ${item.locationShort}`}
                title={`${item.tag}: ${item.locationShort}`}
                className={`group absolute -translate-x-1/2 -translate-y-full cursor-pointer focus:outline-none ${
                  isActive ? 'z-20' : 'z-10 hover:z-20'
                }`}
              >
                <motion.span
                  initial={false}
                  animate={{ scale: pinScaleCompensation }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="relative block origin-bottom"
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#F2B705] ring-4 ring-[#F2B705]/45"
                    />
                  )}
                  <TeardropPinSvg color={item.pinColor} isActive={isActive} />
                </motion.span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Padlet Left Map Controls */}
        <div className="absolute top-4 left-3 z-20 flex flex-col gap-2 sm:left-4">
          <div className="flex flex-col overflow-hidden rounded-xl border border-black/15 bg-white/95 text-[#25211c] shadow-lg backdrop-blur-xs">
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Restablecer vista del mapa"
              title="Vista general"
              className="flex h-9 w-9 cursor-pointer items-center justify-center border-b border-black/10 transition hover:bg-[#f3f4f6]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleZoomChange(0.5)}
              disabled={zoom >= 2.6}
              aria-label="Acercar mapa"
              title="Acercar"
              className="flex h-9 w-9 cursor-pointer items-center justify-center border-b border-black/10 transition hover:bg-[#f3f4f6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleZoomChange(-0.5)}
              disabled={zoom <= 1}
              aria-label="Alejar mapa"
              title="Alejar"
              className="flex h-9 w-9 cursor-pointer items-center justify-center transition hover:bg-[#f3f4f6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Floating Pastel Padlet Detail Card */}
        <AnimatePresence mode="wait">
          {popupOpen && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className={`absolute top-3 left-14 z-30 max-h-[calc(100%-118px)] w-[min(78vw,335px)] overflow-y-auto rounded-2xl border p-4 shadow-2xl sm:top-4 sm:left-16 ${cardThemeClass}`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="font-serif text-lg font-black tracking-tight">
                  {selected.tag}
                </h4>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    aria-label="Ampliar ficha en pantalla completa"
                    title="Ampliar ficha"
                    className="cursor-pointer rounded-full p-1.5 transition hover:bg-black/10"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPopupOpen(false)}
                    aria-label="Cerrar detalle del punto"
                    className="cursor-pointer rounded-full p-1 transition hover:bg-black/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {selected.videoSrc ? (
                <div className="mb-3 aspect-video w-full overflow-hidden rounded-xl bg-black shadow-xs">
                  <NativeVideoPlayer
                    key={selected.id}
                    src={selected.videoSrc}
                    driveFileId={selected.driveFileId}
                    poster={selected.thumbnail}
                    title={selected.subtitle ?? selected.tag}
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  aria-label={`Ampliar imagen de ${selected.tag}`}
                  className="group relative mb-3 block w-full cursor-pointer overflow-hidden rounded-xl shadow-xs"
                >
                  <img
                    src={selected.thumbnail}
                    alt={`${selected.tag} — ${selected.locationShort}`}
                    className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-[10px] font-semibold text-white opacity-90 transition group-hover:bg-black/90">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Ampliar</span>
                  </span>
                </button>
              )}

              {selected.subtitle && (
                <p className="mb-1.5 font-serif text-xs font-bold leading-snug opacity-85">
                  {selected.subtitle}
                </p>
              )}

              <p className="font-serif text-[13.5px] leading-relaxed">{selected.body}</p>

              <div className="mt-3 border-t border-black/15 pt-2.5 text-xs opacity-85">
                <p className="font-serif font-medium opacity-70">Ubicación</p>
                <p className="mt-0.5 font-serif leading-snug">{selected.locationFull}</p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-black/15 pt-2.5 text-xs opacity-80">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold underline-offset-2 hover:underline"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Abrir vista ampliada</span>
                </button>
                <span className="inline-flex items-center gap-1 font-mono-tabular">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>0</span>
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom 10-Card Carousel Strip */}
        <div className="absolute right-0 bottom-3 left-0 z-20 flex gap-2.5 overflow-x-auto px-3 pb-1">
          {filteredItems.map((item) => {
            const isActive = item.id === selected.id && popupOpen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPin(item, true)}
                className={`hover-zoom-card flex min-w-[228px] max-w-[248px] shrink-0 cursor-pointer items-center justify-between gap-2.5 rounded-xl border bg-white/95 p-2.5 text-left text-[#25211c] shadow-lg backdrop-blur-xs ${
                  isActive
                    ? 'border-[#F2B705] ring-2 ring-[#F2B705]'
                    : 'border-white/75'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full border border-black/35 ${pinBadgeClass(
                        item.pinColor
                      )}`}
                      aria-hidden="true"
                    />
                    <p className="truncate text-[10px] text-[#6b7280]">{item.locationShort}</p>
                  </div>
                  <p className="mt-1 truncate font-serif text-xs font-bold">{item.tag}</p>
                </div>
                <img
                  src={item.thumbnail}
                  alt={item.tag}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Padlet Full-Screen Split Lightbox Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            data-interactive-stop="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Cerrar vista ampliada"
              className="fixed top-4 left-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#1f1a17] shadow-xl transition hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[88vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl lg:h-[min(84vh,690px)] lg:grid-cols-12"
            >
              {/* Left Media Stage (NativeVideoPlayer / Full Photo, zero YouTube UI) */}
              <div className="relative flex min-h-[260px] items-center justify-center bg-[#12100e] lg:col-span-8 lg:min-h-0">
                {selected.videoSrc ? (
                  <div className="h-full w-full">
                    <NativeVideoPlayer
                      key={`${selected.id}-modal`}
                      src={selected.videoSrc}
                      driveFileId={selected.driveFileId}
                      poster={selected.thumbnail}
                      title={selected.subtitle ?? selected.tag}
                    />
                  </div>
                ) : (
                  <img
                    src={selected.thumbnail}
                    alt={`${selected.tag} — ${selected.locationFull}`}
                    className="max-h-[48vh] w-full object-contain lg:max-h-full"
                  />
                )}
              </div>

              {/* Right Padlet Editorial Panel */}
              <div className="flex flex-col justify-between overflow-y-auto bg-white p-5 text-[#1f1a17] sm:p-7 lg:col-span-4">
                <div>
                  <p className="font-serif text-[11px] uppercase tracking-widest text-[#78716c]">
                    JICAMARCA EN ACCIÓN
                  </p>
                  <h4 className="mt-2 font-serif text-2xl font-bold tracking-tight">
                    {selected.tag}
                  </h4>

                  <p className="mt-4 font-serif text-[15px] leading-relaxed text-[#292524]">
                    {selected.body}
                  </p>

                  <div className="mt-6">
                    <p className="font-serif text-xs text-[#78716c]">Ubicación</p>
                    <p className="mt-0.5 flex items-start gap-1.5 font-serif text-sm text-[#1f1a17]">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d97724]"
                        aria-hidden="true"
                      />
                      <span>{selected.locationFull}</span>
                    </p>
                  </div>

                  {selected.subtitle && (
                    <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#f8f5ef] p-3 text-xs text-[#57534e]">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#78716c]" aria-hidden="true" />
                      <span className="font-serif leading-snug">{selected.subtitle}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#e7e5e4] pt-4 text-xs text-[#57534e]">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStepModal(-1)}
                      aria-label="Punto anterior"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#d6d3d1] transition hover:bg-[#f5f5f4]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="px-2 font-mono-tabular font-semibold">
                      {selectedIndex + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStepModal(1)}
                      aria-label="Siguiente punto"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#d6d3d1] transition hover:bg-[#f5f5f4]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>0</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
