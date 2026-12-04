import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Backpack,
  ExternalLink,
  Film,
  FolderOpen,
  HeartPulse,
  Moon,
  ShieldAlert,
  Sun,
  Utensils,
  FileText,
} from 'lucide-react';
import { BrigadaAvatar, PostItCompanion } from './components/BrigadaAvatar';
import { EmergencyPoll } from './components/EmergencyPoll';
import { EscapeHuaicoGame } from './components/EscapeHuaicoGame';
import { EvacuationMap } from './components/EvacuationMap';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VideoHub } from './components/VideoHub';
import { CHAPTERS, CHAPTER_POSTITS } from './data/webdocData';

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>('inicio');
  const [scrollPct, setScrollPct] = useState(0);
  const [activeBackpackTab, setActiveBackpackTab] = useState<'botiquin' | 'documentos' | 'alimentos'>('botiquin');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.min(100, Math.round((window.scrollY / totalHeight) * 100)));

      let current = CHAPTERS[0].id as string;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) {
          current = ch.id;
        }
      }
      setActiveChapter(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const backpackDetails = {
    botiquin: {
      title: 'Botiquín de primeros auxilios',
      items: [
        'Alcohol medicinal, gasas estériles, vendas elásticas y esparadrapo.',
        'Analgésicos, antidiarreicos, sales de rehidratación oral y curitas.',
        'Mascarillas KN95 contra el polvo y medicinas de uso crónico familiar.',
      ],
    },
    documentos: {
      title: 'Documentos protegidos y efectivo',
      items: [
        'Copias físicas de DNI de cada integrante, partidas y pólizas en bolsa hermética.',
        'Lista impresa con teléfonos familiares de contacto y tipo de sangre.',
        'Dinero en efectivo (billetes de baja denominación y monedas).',
      ],
    },
    alimentos: {
      title: 'Agua, alimentos y herramientas',
      items: [
        'Agua embotellada (mínimo 2 litros por persona) y alimentos no perecibles.',
        'Linterna LED, radio portátil AM/FM, pilas de repuesto y silbato.',
        'Manta ligera o poncho impermeable y artículos básicos de higiene.',
      ],
    },
  };

  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--ink-primary)] transition-colors duration-200">
      {/* Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-[#D97724] to-[#F2B705] transition-[width] duration-150"
        style={{ width: `${scrollPct}%` }}
      />

      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b-4 border-[#D97724] bg-[#25211c] text-[#fbf4e4] shadow-sm">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2.5 text-left">
            <span className="text-lg font-black tracking-tight text-[#F2B705] sm:text-2xl">
              ¡PREPÁRATE ANTE HUAICOS!
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#videoteca"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#F2B705]/40 bg-[#363028] px-3 py-1.5 text-xs font-bold text-[#F2B705] transition hover:bg-[#463f35] sm:text-sm"
            >
              <Film className="h-4 w-4" aria-hidden="true" />
              <span>Videoteca por categorías</span>
            </a>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F2B705] px-3 py-1.5 text-xs font-bold text-[#25211c] transition hover:bg-[#e0a904] sm:text-sm"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="hidden sm:inline">{dark ? 'Modo claro' : 'Modo oscuro'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Webdoc Layout: Sticky Chapter Sidebar + Editorial Reading Column */}
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[270px_minmax(0,1fr)]">
        {/* Chapter Navigation Rail */}
        <nav
          aria-label="Capítulos del webdocumental"
          className="sticky top-[57px] z-30 flex gap-1.5 overflow-x-auto border-b border-[#4d463c] bg-[#2d2924] px-3 py-2.5 text-[#fbf4e4] md:top-[61px] md:block md:h-[calc(100vh-61px)] md:overflow-y-auto md:border-r md:border-b-0 md:px-4 md:py-6"
        >
          <p className="mb-3 hidden px-2 font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#C9B99B] md:block">
            Capítulos · Webdoc
          </p>
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2.5 text-sm transition md:mb-1 md:w-full md:border-b md:border-white/10 ${
                  isActive
                    ? 'bg-[#F2B705] font-bold text-[#25211c]'
                    : 'text-[#e5dbc8] hover:bg-white/10'
                }`}
              >
                <small
                  className={`font-mono-tabular text-xs font-bold ${
                    isActive ? 'text-[#25211c]' : 'text-[#F2B705]'
                  }`}
                >
                  {ch.code}
                </small>
                <span className="whitespace-nowrap md:whitespace-normal">{ch.label}</span>
              </a>
            );
          })}

          {/* Brigada Quick Anchor on Desktop Sidebar */}
          <div className="mt-6 hidden rounded-xl border border-white/10 bg-[#3a342c] p-4 md:block">
            <div className="flex flex-col items-center text-center">
              <BrigadaAvatar pose="saludando" size="sm" />
              <p className="mt-2 font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#F2B705]">
                Brigada Jicamarca
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#e5dbc8]">
                Acompaña cada capítulo con datos de contexto, post-its preventivos y el simulador 2D.
              </p>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-10 lg:px-12">
          {/* ==================== CAPÍTULO 1 ==================== */}
          <section
            id="inicio"
            className="scroll-mt-20 space-y-8 border-b border-[var(--border-hairline)] pb-14"
          >
            {/* Hero Cover */}
            <div
              className="relative overflow-hidden rounded-2xl bg-cover bg-center p-6 text-white shadow-md sm:p-10"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, rgba(31, 23, 17, 0.92) 0%, rgba(31, 23, 17, 0.72) 55%, rgba(31, 23, 17, 0.35) 100%), url('/images/jicamarca-portada.webp')",
              }}
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
                    Jicamarca · Anexo 22 · Webdocumental interactivo
                  </p>
                  <h1 className="text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                    Mientras llega <em className="font-semibold italic text-[#F2B705]">la ayuda</em>
                  </h1>
                  <p className="max-w-xl text-base leading-relaxed text-[#efe6d6] sm:text-lg">
                    Memoria comunitaria del huaico de marzo de 2023, testimonios vecinales organizados en video, guía preventiva y simulación en 2D para actuar antes de que baje la quebrada.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="#jicamarca"
                      className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] transition hover:bg-[#e0a904]"
                    >
                      <span>Explorar testimonios</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#juego"
                      className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-black/35 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-black/55"
                    >
                      <span>Jugar: Escapa del huaico</span>
                    </a>
                  </div>
                </div>

                <figure className="lg:col-span-5">
                  <img
                    src="/images/jicamarca-vecinos.webp"
                    alt="Vecinos frente a una vivienda afectada tras el paso del huaico"
                    className="w-full rounded-xl border border-white/25 object-cover shadow-lg"
                  />
                  <figcaption className="mt-2 font-mono-tabular text-xs text-[#e3d7c3]">
                    Fig. 01 · Registro fotográfico de campo tras el descenso del lodo.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Chapter 1 Editorial Narrative + Balance 2023 */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                    Capítulo 01 · 15 de marzo de 2023 · Anexo 22, sector El Valle
                  </p>
                  <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-5xl">
                    Cuando el huaico lo arrasó todo
                  </h2>
                </div>

                <p className="max-w-prose text-lg leading-relaxed text-[var(--ink-secondary)] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[var(--ink-primary)]">
                  Las lluvias intensas asociadas al ciclón Yaku activaron las quebradas que rodean Jicamarca. En cuestión de minutos, el lodo, las piedras y el agua turbia descendieron desde los cerros e invadieron calles, viviendas y el Centro de Salud El Valle.
                </p>

                <p className="max-w-prose text-base leading-relaxed text-[var(--ink-secondary)]">
                  En este recorrido interactivo, la <strong>Brigada Jicamarca</strong> te acompaña con preguntas vecinales en video, notas clave para comprender el territorio, recomendaciones de especialistas y un simulador 2D para entrenar la respuesta familiar.
                </p>

                <div className="editorial-card flex flex-col items-center gap-4 rounded-xl p-5 sm:flex-row">
                  <BrigadaAvatar pose="saludando" size="sm" />
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#D97724]">
                      Bienvenida · Brigada Jicamarca
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      «Hola, soy parte de la Brigada Jicamarca. Mientras avanzas por la historia verás tarjetas tipo post-it con cifras y consejos prácticos que no podemos olvidar antes de la próxima temporada de lluvias.»
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-5">
                <aside className="editorial-card rounded-xl p-6">
                  <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#A92F27] dark:text-[#fca5a5]">
                    Balance de marzo de 2023 · Jicamarca
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-4 border-b border-[var(--border-hairline)] pb-4">
                    <div>
                      <span className="font-mono-tabular text-3xl font-black text-[var(--ink-primary)] sm:text-4xl">
                        500
                      </span>
                      <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                        Viviendas afectadas en El Valle
                      </p>
                    </div>
                    <div>
                      <span className="font-mono-tabular text-3xl font-black text-[#D97724] sm:text-4xl">
                        +3 500
                      </span>
                      <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                        Personas damnificadas
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Reporte recogido tras la emergencia por lluvias en Jicamarca (Anexo 22).
                  </p>
                  <a
                    href="https://elcomercio.pe/lima/sucesos/lluvias-y-huaicos-sin-comida-ni-vivienda-los-fatidicos-efectos-del-huaico-en-jicamarca-huarochiri-ciclon-yaku-inundaciones-aludes-viviendas-damnificados-lima-noticia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#8B6247] underline underline-offset-4 hover:text-[#D97724] dark:text-[#F2B705]"
                  >
                    <span>Balance de la Defensoría en El Comercio</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </aside>

                <PostItCompanion item={CHAPTER_POSTITS.cap1Sjl} />
              </div>
            </div>

            {/* Interactive Poll */}
            <EmergencyPoll />
          </section>

          {/* ==================== CAPÍTULO 2 ==================== */}
          <section
            id="jicamarca"
            className="scroll-mt-20 space-y-8 border-b border-[var(--border-hairline)] py-14"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                  Capítulo 02 · Memoria comunitaria (4 testimonios)
                </p>
                <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-5xl">
                  Testimonios de Jicamarca
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                  Selecciona cada pregunta para escuchar los relatos de las familias afectadas y desbloquear las notas contextuales sobre cómo viven los pobladores después de la emergencia.
                </p>
              </div>
            </div>

            <TestimonialsSection />

            <PostItCompanion item={CHAPTER_POSTITS.cap2Balance} align="right" />
          </section>

          {/* ==================== CAPÍTULO 3 ==================== */}
          <section
            id="mochila"
            className="scroll-mt-20 space-y-8 border-b border-[var(--border-hairline)] py-14"
          >
            <div>
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                Capítulo 03 · Preparación previa
              </p>
              <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-5xl">
                La voz del especialista y tu mochila de emergencia
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                Antes de que suene la alerta, la diferencia entre improvisar y evacuar a tiempo está en preparar los suministros críticos del hogar.
              </p>
            </div>

            {/* Specialist guidance + Interactive Backpack Categories */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="editorial-card space-y-5 rounded-xl p-6 lg:col-span-5">
                <div className="flex items-center gap-2 text-[#D97724]">
                  <Backpack className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                    Guía del especialista · 3 pilares
                  </span>
                </div>
                <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                  Explora los bloques esenciales recomendados para sobrevivir las primeras 24 horas tras la evacuación hacia una zona alta:
                </p>

                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilares de la mochila">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeBackpackTab === 'botiquin'}
                    onClick={() => setActiveBackpackTab('botiquin')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-bold transition ${
                      activeBackpackTab === 'botiquin'
                        ? 'bg-[#F2B705] text-[#25211c]'
                        : 'bg-[var(--surface-muted)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <HeartPulse className="h-4 w-4" aria-hidden="true" />
                    <span>Botiquín</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeBackpackTab === 'documentos'}
                    onClick={() => setActiveBackpackTab('documentos')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-bold transition ${
                      activeBackpackTab === 'documentos'
                        ? 'bg-[#F2B705] text-[#25211c]'
                        : 'bg-[var(--surface-muted)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Documentos</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeBackpackTab === 'alimentos'}
                    onClick={() => setActiveBackpackTab('alimentos')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-bold transition ${
                      activeBackpackTab === 'alimentos'
                        ? 'bg-[#F2B705] text-[#25211c]'
                        : 'bg-[var(--surface-muted)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <Utensils className="h-4 w-4" aria-hidden="true" />
                    <span>Alimentos y equipo</span>
                  </button>
                </div>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-4">
                  <h3 className="text-lg font-bold">
                    {backpackDetails[activeBackpackTab].title}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {backpackDetails[activeBackpackTab].items.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://drive.google.com/drive/folders/1fKJqGmkLjrrl5rrr_XDVZpE4h_CxsF_X?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#8B6247] underline underline-offset-4 hover:text-[#D97724] dark:text-[#F2B705]"
                >
                  <FolderOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir carpeta Drive de imágenes y videos</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Specialist Backpack Video immediately after Specialist explanation */}
              <div className="editorial-card overflow-hidden rounded-xl lg:col-span-7">
                <div className="border-b border-[var(--border-hairline)] bg-[var(--surface-muted)] px-5 py-3.5">
                  <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                    Video práctico · Paso a paso
                  </span>
                  <h3 className="mt-0.5 text-xl font-bold">
                    Cómo armar tu mochila de emergencia
                  </h3>
                </div>
                <div className="aspect-video w-full bg-[#1a1714]">
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/n6GW5NxBOrU?rel=0"
                    title="Video del equipo sobre el armado de la mochila de emergencia"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm">
                  <span className="text-[var(--ink-secondary)]">
                    Material educativo complementario tras la guía del especialista.
                  </span>
                  <a
                    href="https://youtu.be/n6GW5NxBOrU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#8B6247] underline underline-offset-4 hover:text-[#D97724] dark:text-[#F2B705]"
                  >
                    <span>Ver video en YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* 3 Post-its below Specialist & Mochila */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {CHAPTER_POSTITS.cap3List.map((note) => (
                <PostItCompanion key={note.id} item={note} />
              ))}
            </div>
          </section>

          {/* ==================== CAPÍTULO 4 ==================== */}
          <section
            id="juego"
            className="scroll-mt-20 space-y-8 border-b border-[var(--border-hairline)] py-14"
          >
            <div>
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#D97724]">
                Capítulo 04 · Videojuego interactivo en 2D
              </p>
              <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-5xl">
                Escapa del huaico
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                Pon a prueba lo aprendido en dos fases continuas: prepara tu mochila en 60 segundos dentro de un patio de Jicamarca y luego evacua cuesta arriba hacia la zona segura.
              </p>
            </div>

            <EscapeHuaicoGame />

            {/* 3 Post-its below the Game */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {CHAPTER_POSTITS.cap4List.map((note) => (
                <PostItCompanion key={note.id} item={note} />
              ))}
            </div>
          </section>

          {/* ==================== CAPÍTULO 5 + VIDEOTECA ==================== */}
          <section id="rutas" className="scroll-mt-20 space-y-10 pt-14 pb-8">
            <div>
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                Capítulo 05 · Territorio y prevención futura
              </p>
              <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-5xl">
                Rutas de evacuación en Anexo 22
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                Explora el plano interactivo de El Valle en Jicamarca (<span className="font-mono-tabular">-11.880209, -76.953531</span>) para distinguir los ejes de quebrada peligrosos y los puntos altos de encuentro vecinal.
              </p>
            </div>

            <EvacuationMap />

            {/* Videoteca Categorizada */}
            <div id="videoteca" className="scroll-mt-20 space-y-4 pt-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#D97724]">
                    Archivo organizado por categorías
                  </p>
                  <h3 className="mt-1 text-2xl font-bold leading-tight sm:text-4xl">
                    Videoteca completa y enlaces del documental
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                  <ShieldAlert className="h-4 w-4 text-[#D97724]" aria-hidden="true" />
                  <span>5 videos en YouTube · 2 carpetas Drive · Prensa y mapa</span>
                </div>
              </div>

              <VideoHub />
            </div>

            {/* Post-it ENFEN 2026 - 2027 */}
            <PostItCompanion item={CHAPTER_POSTITS.cap5Enfen} align="right" />

            {/* Closing Pull Quote */}
            <div className="space-y-6 border-t border-[var(--border-hairline)] pt-10 text-center">
              <blockquote className="editorial-quote mx-auto max-w-3xl text-3xl italic leading-snug sm:text-4xl">
                «El agua pasó. Para las familias, la espera continuó.»
              </blockquote>
              <div>
                <a
                  href="#inicio"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] transition hover:bg-[#e0a904]"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Volver al inicio</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#4d463c] bg-[#25211c] px-6 py-6 text-center text-sm text-[#e5dbc8]">
        Mientras llega la ayuda · Webdocumental interactivo sobre los huaicos en Jicamarca (Anexo 22, sector El Valle)
      </footer>
    </div>
  );
}
