import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/webdocData';
import { NativeVideoPlayer } from './NativeVideoPlayer';

interface PadletPinItem {
  id: string;
  tag: 'TESTIMONIO' | 'RUTA DE EVACUACIÓN' | 'RUTAS DE EVACUACIÓN' | 'FOTOS';
  theme: 'pink' | 'green' | 'yellow';
  pinColor: 'orange' | 'red' | 'green';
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

const PADLET_ITEMS: PadletPinItem[] = [
  {
    id: 'padlet-testimonio-1',
    tag: 'TESTIMONIO',
    theme: 'pink',
    pinColor: 'orange',
    locationShort: '429W+XGP, San Antonio de Chacll...',
    locationFull: '429W+XGP, San Antonio de Chaclla 15449, Perú',
    subtitle: 'Testimonios de la población de Jicamarca - San Antonio Chaclla',
    body: 'Vecinas y vecinos con más de 15 y 20 años viviendo en Jicamarca (San Antonio de Chaclla) relatan cómo las lluvias constantes y una bajada leve el día anterior ocultaron la magnitud real del desastre. Testimonios sobre por qué nunca debemos subestimar las primeras señales de alerta en la quebrada.',
    thumbnail: MEDIA_ASSETS.cap1WelcomePhoto,
    videoSrc: '/videos/testimonio-1.mp4',
    driveFileId: '1kMQ2ChRZ7jMNpN_jkKEBCJIe_PCH_RJr',
    xPct: 55.2,
    yPct: 8.5,
  },
  {
    id: 'padlet-ruta-1',
    tag: 'RUTA DE EVACUACIÓN',
    theme: 'green',
    pinColor: 'green',
    locationShort: '429W+4C5, Las Palomas, San Anto...',
    locationFull: '429W+4C5, Las Palomas, San Antonio de Chaclla 15449, Perú',
    subtitle: 'PASAJE',
    body: 'Prioriza la altura, ante lluvias intensas o huaicos, busca siempre zonas altas y aléjate de cauces y quebradas, aunque parezcan secas.',
    thumbnail: MEDIA_ASSETS.routePhoto1,
    xPct: 46.7,
    yPct: 68,
  },
  {
    id: 'padlet-ruta-2',
    tag: 'RUTAS DE EVACUACIÓN',
    theme: 'green',
    pinColor: 'green',
    locationShort: '428V+GW, San Antonio de Chaclla...',
    locationFull: '428V+GW, San Antonio de Chaclla 15449, Perú',
    subtitle: 'PASAJE',
    body: 'Si evacuas, usa zapatillas o botas cerradas con buena suela; el lodo y las piedras vuelven peligrosas las sandalias.',
    thumbnail: MEDIA_ASSETS.routePhoto2,
    xPct: 48.3,
    yPct: 70,
  },
  {
    id: 'padlet-testimonio-2',
    tag: 'TESTIMONIO',
    theme: 'pink',
    pinColor: 'red',
    locationShort: '429W+H64, Av. Andres Avelino Ca...',
    locationFull: '429W+H64, Av. Andrés Avelino Cáceres, San Antonio de Chaclla, Perú',
    subtitle: 'Testimonios de la población de Jicamarca - San Antonio Chaclla',
    body: 'Cerca de la 1:00 p. m., el ruido de las lluvias y el aviso de los vecinos del cerro marcaron segundos decisivos para salvar la vida. Pobladores de la zona narran la desesperación de huir hacia las partes altas, el derrumbe de sus paredes y el dolor de perder su hogar, sus pertenencias y sus animales en cuestión de minutos.',
    thumbnail: MEDIA_ASSETS.heroBg,
    videoSrc: '/videos/testimonio-2.mp4',
    driveFileId: '10DPwbKoGqESDK4fw-DFRIx7PDRNLuoxa',
    xPct: 51.6,
    yPct: 33,
  },
  {
    id: 'padlet-fotos',
    tag: 'FOTOS',
    theme: 'yellow',
    pinColor: 'orange',
    locationShort: '428V+GW, San Antonio de Chaclla...',
    locationFull: '428V+GW, San Antonio de Chaclla 15449, Perú',
    body: 'Recorre esta ruta en un día normal para que no te tome por sorpresa los desniveles u obstáculos para llegar.',
    thumbnail: MEDIA_ASSETS.archiveFeaturePhoto,
    xPct: 50.4,
    yPct: 43,
  },
];

export const PadletJicamarcaMap: React.FC = () => {
  const [activePinId, setActivePinId] = useState<string>(PADLET_ITEMS[0].id);
  const [popupOpen, setPopupOpen] = useState<boolean>(true);

  const selected = PADLET_ITEMS.find((p) => p.id === activePinId) ?? PADLET_ITEMS[0];

  const cardThemeClass =
    selected.theme === 'pink'
      ? 'bg-[#fde2e4] text-[#25211c] border-[#f4b6bc]'
      : selected.theme === 'green'
      ? 'bg-[#dcfce7] text-[#142c1d] border-[#86efac]'
      : 'bg-[#fef3c7] text-[#25211c] border-[#fde047]';

  const pinBgClass = (color: PadletPinItem['pinColor']) =>
    color === 'green'
      ? 'bg-emerald-600'
      : color === 'red'
      ? 'bg-red-600'
      : 'bg-orange-500';

  return (
    <div
      data-interactive-stop="true"
      className="editorial-card editorial-card-static overflow-hidden rounded-2xl border border-[#24344d]"
    >
      {/* Padlet Navy Top Bar */}
      <div className="flex items-center justify-between gap-3 bg-[#0f1c36] px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <img
            src={MEDIA_ASSETS.cap1WelcomePhoto}
            alt="Miniatura Jicamarca"
            className="h-8 w-11 rounded-sm border border-white/25 object-cover"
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
        <span className="hidden rounded-md bg-white/10 px-2.5 py-1 font-mono-tabular text-[11px] font-bold text-[#F2B705] sm:inline-block">
          Anexo 22 · San Antonio de Chaclla
        </span>
      </div>

      {/* Satellite Map Stage */}
      <div className="relative min-h-[470px] w-full overflow-hidden bg-[#2b2520] sm:min-h-[540px]">
        <img
          src="/images/jicamarca-satellite.jpg"
          alt="Vista satelital interactiva de Jicamarca en San Antonio de Chaclla"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
        />

        {/* Interactive Pins on Satellite Map */}
        {PADLET_ITEMS.map((item) => {
          const isActive = item.id === activePinId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActivePinId(item.id);
                setPopupOpen(true);
              }}
              style={{ left: `${item.xPct}%`, top: `${item.yPct}%` }}
              aria-label={`${item.tag} - ${item.locationShort}`}
              className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform ${
                isActive ? 'scale-125' : 'hover:scale-115'
              }`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-white shadow-lg ${pinBgClass(
                  item.pinColor
                )} ${isActive ? 'ring-4 ring-[#F2B705]/90' : ''}`}
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          );
        })}

        {/* Floating Padlet Detail Card */}
        {popupOpen && (
          <div
            className={`absolute top-3 left-3 z-20 max-h-[385px] w-[min(92vw,340px)] overflow-y-auto rounded-2xl border p-4 shadow-2xl sm:top-4 sm:left-4 ${cardThemeClass}`}
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h4 className="font-serif text-lg font-black tracking-tight">
                {selected.tag}
              </h4>
              <button
                type="button"
                onClick={() => setPopupOpen(false)}
                aria-label="Cerrar detalle del punto"
                className="rounded-full p-1 hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selected.videoSrc ? (
              <div className="mb-3 aspect-video w-full overflow-hidden rounded-lg bg-black shadow-xs">
                <NativeVideoPlayer
                  key={selected.id}
                  src={selected.videoSrc}
                  driveFileId={selected.driveFileId}
                  poster={selected.thumbnail}
                  title={selected.subtitle ?? selected.tag}
                />
              </div>
            ) : (
              <img
                src={selected.thumbnail}
                alt={selected.tag}
                className="mb-3 aspect-[16/10] w-full rounded-lg object-cover shadow-xs"
              />
            )}

            {selected.subtitle && (
              <p className="mb-1.5 font-serif text-xs font-bold leading-snug opacity-80">
                {selected.subtitle}
              </p>
            )}

            <p className="font-serif text-sm leading-relaxed">{selected.body}</p>

            <div className="mt-3 border-t border-black/15 pt-2 text-xs opacity-80">
              <p className="font-semibold">Ubicación</p>
              <p>{selected.locationFull}</p>
            </div>
          </div>
        )}

        {/* Bottom Horizontal Cards Strip */}
        <div className="absolute right-0 bottom-3 left-0 z-20 flex gap-2.5 overflow-x-auto px-3 pb-1">
          {PADLET_ITEMS.map((item) => {
            const isActive = item.id === activePinId && popupOpen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePinId(item.id);
                  setPopupOpen(true);
                }}
                className={`hover-zoom-card flex min-w-[230px] max-w-[250px] shrink-0 items-center justify-between gap-2.5 rounded-xl border bg-white/95 p-2.5 text-left text-[#25211c] shadow-lg backdrop-blur-xs ${
                  isActive
                    ? 'border-[#F2B705] ring-2 ring-[#F2B705]'
                    : 'border-white/70'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] text-[#6b7280]">
                    {item.locationShort}
                  </p>
                  <p className="mt-0.5 truncate font-serif text-xs font-bold">
                    {item.tag}
                  </p>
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
    </div>
  );
};
