import React, { useState } from 'react';
import { Camera, Compass, ExternalLink, MapPin, ShieldAlert, ShieldCheck } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/webdocData';

interface MapPoint {
  id: string;
  title: string;
  type: 'safe' | 'risk' | 'health';
  x: number;
  y: number;
  description: string;
  primaryRouteImg?: string;
}

const MAP_POINTS: MapPoint[] = [
  {
    id: 'punto-alto-norte',
    title: 'Zona Segura Alta · Sector Norte',
    type: 'safe',
    x: 112,
    y: 78,
    description: 'Terreno elevado fuera del eje de la quebrada. Punto de encuentro vecinal prioritario.',
    primaryRouteImg: MEDIA_ASSETS.routePhoto1,
  },
  {
    id: 'punto-alto-este',
    title: 'Mirador Seguro · Ladera Este',
    type: 'safe',
    x: 505,
    y: 92,
    description: 'Cota superior alejada de las calles inundables. Espacio abierto para reagrupamiento.',
    primaryRouteImg: MEDIA_ASSETS.routePhoto2,
  },
  {
    id: 'centro-salud',
    title: 'Centro de Salud El Valle',
    type: 'health',
    x: 332,
    y: 258,
    description: 'Referencia clave del Anexo 22 afectada en marzo de 2023. Evacuar hacia ladera este u oeste ante alerta.',
  },
  {
    id: 'quebrada-eje',
    title: 'Cauce de la Quebrada El Valle',
    type: 'risk',
    x: 295,
    y: 162,
    description: 'Zona de máximo peligro durante lluvias intensas. Nunca cruzar ni caminar siguiendo el sentido de la corriente.',
  },
];

const ROUTE_PHOTOS = [
  {
    id: 'ruta-1',
    pointId: 'punto-alto-norte',
    src: MEDIA_ASSETS.routePhoto1,
    title: 'Ruta 01 · Subida hacia Zona Segura Alta (Sector Norte)',
    alt: 'Fotografía de la ruta de evacuación 1 hacia zona segura alta en Jicamarca',
  },
  {
    id: 'ruta-2',
    pointId: 'punto-alto-este',
    src: MEDIA_ASSETS.routePhoto2,
    title: 'Ruta 02 · Subida hacia Mirador Seguro (Ladera Este)',
    alt: 'Fotografía de la ruta de evacuación 2 hacia ladera elevada en Jicamarca',
  },
];

export const EvacuationMap: React.FC = () => {
  const [showRoutes, setShowRoutes] = useState(true);
  const [showRiskZone, setShowRiskZone] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState<MapPoint>(MAP_POINTS[0]);

  const orderedRoutePhotos =
    selectedPoint.id === 'punto-alto-este'
      ? [ROUTE_PHOTOS[1], ROUTE_PHOTOS[0]]
      : ROUTE_PHOTOS;

  return (
    <div className="editorial-card overflow-hidden rounded-xl shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-muted)] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#D97724]" aria-hidden="true" />
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest">
            Anexo 22 · El Valle · -11.880209, -76.953531
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRiskZone((v) => !v)}
            aria-pressed={showRiskZone}
            className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
              showRiskZone
                ? 'bg-[#A92F27] text-white'
                : 'border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)]'
            }`}
          >
            Cauce de riesgo
          </button>
          <button
            type="button"
            onClick={() => setShowRoutes((v) => !v)}
            aria-pressed={showRoutes}
            className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
              showRoutes
                ? 'bg-[#F2B705] text-[#25211c]'
                : 'border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)]'
            }`}
          >
            Rutas hacia zonas altas
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative bg-[#e9dec9] p-4 dark:bg-[#2a2621] lg:col-span-8">
          <svg
            viewBox="0 0 640 360"
            className="h-auto w-full rounded-lg border border-[var(--border-hairline)] bg-[#dfd1b7] dark:bg-[#332e27]"
            role="img"
            aria-label="Plano esquemático de evacuación en Jicamarca Anexo 22 hacia zonas elevadas"
          >
            {/* Topographic contour hills */}
            <path d="M0 130 Q120 40 250 110 L250 0 L0 0 Z" fill="#C9B99B" opacity="0.7" />
            <path d="M0 95 Q100 25 210 85 L210 0 L0 0 Z" fill="#B78B62" opacity="0.5" />
            <path d="M390 0 L640 0 L640 165 Q510 55 390 120 Z" fill="#C9B99B" opacity="0.7" />
            <path d="M445 0 L640 0 L640 120 Q535 35 445 85 Z" fill="#8B6247" opacity="0.45" />

            {/* Urban grid */}
            <g stroke="#56534D" strokeOpacity="0.28" strokeWidth="1.5">
              <line x1="70" y1="210" x2="580" y2="210" />
              <line x1="60" y1="260" x2="590" y2="260" />
              <line x1="80" y1="310" x2="570" y2="310" />
              <line x1="160" y1="150" x2="140" y2="335" />
              <line x1="250" y1="170" x2="235" y2="335" />
              <line x1="395" y1="170" x2="415" y2="335" />
              <line x1="490" y1="155" x2="520" y2="335" />
            </g>

            {/* Quebrada flood channel */}
            {showRiskZone && (
              <g>
                <path
                  d="M312 10 C306 85, 290 140, 295 205 C300 265, 315 310, 322 355"
                  fill="none"
                  stroke="#A92F27"
                  strokeWidth="34"
                  strokeOpacity="0.28"
                />
                <path
                  d="M312 10 C306 85, 290 140, 295 205 C300 265, 315 310, 322 355"
                  fill="none"
                  stroke="#A92F27"
                  strokeWidth="6"
                  strokeDasharray="10 6"
                />
                <text
                  x="318"
                  y="340"
                  fill="#A92F27"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  EJE DE QUEBRADA (NO CRUZAR)
                </text>
              </g>
            )}

            {/* Safe uphill evacuation routes */}
            {showRoutes && (
              <g>
                <path
                  d="M225 260 L150 185 L118 96"
                  fill="none"
                  stroke="#F2B705"
                  strokeWidth="5"
                  strokeDasharray="8 5"
                  strokeLinecap="round"
                />
                <path
                  d="M395 258 L460 185 L498 106"
                  fill="none"
                  stroke="#F2B705"
                  strokeWidth="5"
                  strokeDasharray="8 5"
                  strokeLinecap="round"
                />
                <polygon points="118,86 111,102 127,100" fill="#F2B705" />
                <polygon points="502,94 489,106 505,112" fill="#F2B705" />
              </g>
            )}

            {/* Interactive markers */}
            {MAP_POINTS.map((pt) => {
              const active = selectedPoint.id === pt.id;
              const fill =
                pt.type === 'safe'
                  ? '#15803D'
                  : pt.type === 'health'
                  ? '#D97724'
                  : '#A92F27';

              return (
                <g
                  key={pt.id}
                  onClick={() => setSelectedPoint(pt)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={pt.title}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPoint(pt);
                    }
                  }}
                >
                  {active && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="20"
                      fill={fill}
                      opacity="0.24"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="11"
                    fill={fill}
                    stroke="#FFF9E9"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 24}
                    textAnchor="middle"
                    fill="#25211c"
                    fontSize="10.5"
                    fontWeight="700"
                    className="dark:fill-[#fbf4e4]"
                  >
                    {pt.type === 'safe' ? 'ZONA SEGURA' : pt.type === 'health' ? 'C.S. EL VALLE' : 'QUEBRADA'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-4 p-5 lg:col-span-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {selectedPoint.type === 'safe' ? (
                <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              ) : selectedPoint.type === 'risk' ? (
                <ShieldAlert className="h-5 w-5 text-[#A92F27]" />
              ) : (
                <MapPin className="h-5 w-5 text-[#D97724]" />
              )}
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                Punto seleccionado
              </span>
            </div>

            <h4 className="text-xl font-bold leading-snug">{selectedPoint.title}</h4>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {selectedPoint.description}
            </p>

            <div className="space-y-1.5 border-t border-[var(--border-hairline)] pt-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                Explorar puntos del sector:
              </p>
              <div className="flex flex-col gap-1.5">
                {MAP_POINTS.map((pt) => {
                  const isSafe = pt.type === 'safe';
                  const isActive = selectedPoint.id === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setSelectedPoint(pt)}
                      className={`hover-zoom-card flex items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-xs font-semibold ${
                        isActive
                          ? isSafe
                            ? 'bg-emerald-700 text-white ring-2 ring-[#F2B705]/80'
                            : 'bg-[#F2B705] text-[#25211c]'
                          : isSafe
                          ? 'border border-emerald-700/35 bg-emerald-700/12 text-emerald-950 hover:bg-emerald-700/20 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-100'
                          : 'bg-[var(--surface-muted)] text-[var(--ink-primary)] hover:opacity-85'
                      }`}
                    >
                      <span>{pt.title}</span>
                      {isSafe && (
                        <Camera className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=-11.880209,-76.953531"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25211c] px-4 py-2.5 text-sm font-bold text-[#F2B705] transition hover:opacity-90 dark:bg-[#F2B705] dark:text-[#25211c]"
          >
            <span>Abrir ubicación real (-11.8802, -76.9535)</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Safe Route Field Photos revealed when safe zones are active */}
      {selectedPoint.type === 'safe' && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--surface-muted)]/60 p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-300">
                Registro visual de rutas hacia zonas seguras
              </span>
            </div>
            <span className="text-xs text-[var(--ink-secondary)]">
              Rutas verificadas fuera del eje de quebrada
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {orderedRoutePhotos.map((photo) => {
              const highlighted = photo.pointId === selectedPoint.id;
              return (
                <figure
                  key={photo.id}
                  className={`hover-zoom-card overflow-hidden rounded-xl border bg-[#25211c] ${
                    highlighted
                      ? 'border-emerald-600 ring-2 ring-emerald-500/40 shadow-md'
                      : 'border-[var(--border-hairline)] opacity-90'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-[#fbf4e4]">
                    <span>{photo.title}</span>
                    {highlighted && (
                      <span className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#F2B705]">
                        Ruta activa
                      </span>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
