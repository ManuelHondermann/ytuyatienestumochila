import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Backpack,
  ExternalLink,
  FileText,
  HeartPulse,
  Home,
  MapPin,
  Moon,
  Play,
  Stethoscope,
  Sun,
  Users,
  Utensils,
} from 'lucide-react';
import { motion, MotionConfig, useScroll, useTransform } from 'motion/react';
import { BrigadaAvatar, PostItCompanion } from './components/BrigadaAvatar';
import { EmergencyPoll } from './components/EmergencyPoll';
import { EscapeHuaicoGame } from './components/EscapeHuaicoGame';
import { EvacuationMap } from './components/EvacuationMap';
import { NativeVideoPlayer } from './components/NativeVideoPlayer';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  CHAPTERS,
  CHAPTER_POSTITS,
  HERMES_SPECIALIST_INTRO,
  MEDIA_ASSETS,
  VIDEOS,
} from './data/webdocData';

const HERMES_VIDEOS = VIDEOS.filter((v) => v.id.startsWith('hermes-'));

const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  amount?: number;
  className?: string;
}> = ({ children, delay = 0, amount = 0.08, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 38, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: false, amount }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const ScrollParallax: React.FC<{
  children: React.ReactNode;
  distance?: number;
  className?: string;
}> = ({ children, distance = 24, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

interface ChapterBannerProps {
  kicker: string;
  title: string;
  emphasisWord?: string;
  subtitle: string;
  bgImage: string;
  children?: React.ReactNode;
}

const ChapterBanner: React.FC<ChapterBannerProps> = ({
  kicker,
  title,
  emphasisWord,
  subtitle,
  bgImage,
  children,
}) => {
  return (
    <div
      className="editorial-banner-bleed border-y border-white/10 px-6 py-12 text-[#fbf4e4] sm:px-10 sm:py-16 lg:px-16 lg:py-20"
      style={{
        backgroundImage: `linear-gradient(92deg, rgba(16, 12, 9, 0.94) 0%, rgba(20, 15, 11, 0.78) 48%, rgba(16, 12, 9, 0.34) 100%), url('${bgImage}')`,
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1220px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.14 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#F2B705]" />
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
              {kicker}
            </p>
          </div>
          <h2 className="text-3xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            {title}{' '}
            {emphasisWord && (
              <em className="font-semibold italic text-[#F2B705]">{emphasisWord}</em>
            )}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#efe6d6] sm:text-lg">
            {subtitle}
          </p>
        </motion.div>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>('inicio');
  const [scrollPct, setScrollPct] = useState(0);
  const [activeBackpackTab, setActiveBackpackTab] = useState<
    'botiquin' | 'documentos' | 'alimentos'
  >('botiquin');
  const [activeHermesIndex, setActiveHermesIndex] = useState(0);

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

  const activeHermesVideo = HERMES_VIDEOS[activeHermesIndex] ?? HERMES_VIDEOS[0];

  return (
    <MotionConfig reducedMotion="user">
    <div className="editorial-texture-grain min-h-screen bg-[var(--surface-page)] text-[var(--ink-primary)] transition-colors duration-200">
      {/* Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-[#D97724] to-[#F2B705] transition-[width] duration-150"
        style={{ width: `${scrollPct}%` }}
      />

      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#F2B705]/70 bg-[#1d1915]/95 text-[#fbf4e4] backdrop-blur-md">
        <div className="flex w-full items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2.5 text-left">
            <span className="text-lg font-black tracking-tight text-[#F2B705] sm:text-2xl">
              ¡PREPÁRATE ANTE HUAICOS!
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F2B705] px-3 py-1.5 text-xs font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904] sm:text-sm"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="hidden sm:inline">{dark ? 'Modo claro' : 'Modo oscuro'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Webdoc Layout: Full-bleed Sticky Chapter Sidebar + Editorial Reading Column */}
      <div className="grid w-full grid-cols-1 md:grid-cols-[248px_minmax(0,1fr)] lg:grid-cols-[264px_minmax(0,1fr)]">
        {/* Chapter Navigation Rail */}
        <nav
          aria-label="Capítulos del webdocumental"
          className="editorial-sidebar-grain sticky top-[53px] z-30 flex gap-1.5 overflow-x-auto border-b border-[#3d352c] px-3 py-2.5 text-[#fbf4e4] md:top-[57px] md:block md:h-[calc(100vh-57px)] md:overflow-y-auto md:border-r md:border-b-0 md:px-4 md:py-6"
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
                    ? 'bg-[#F2B705] font-bold text-[#25211c] shadow-sm'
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
          <div className="liquid-glass-dark mt-6 hidden rounded-xl p-4 md:block">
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
        <main className="min-w-0">
          {/* ==================== CAPÍTULO 1 ==================== */}
          <section
            id="inicio"
            className="scroll-mt-16 border-b border-[var(--border-hairline)]"
          >
            {/* Full-bleed Hero Cover with 6.jpg atmospheric background & transparencies + Cover Video */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="editorial-banner-bleed px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16 lg:py-20"
              style={{
                backgroundImage: `linear-gradient(96deg, rgba(16, 12, 9, 0.94) 0%, rgba(22, 16, 12, 0.78) 50%, rgba(16, 12, 9, 0.38) 100%), url('${MEDIA_ASSETS.heroBg}')`,
              }}
            >
              <div className="relative z-10 mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#F2B705]" />
                    <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
                      Jicamarca · Anexo 22 · Webdocumental interactivo
                    </p>
                  </div>
                  <h1 className="text-4xl font-black leading-[1.01] tracking-tight sm:text-6xl lg:text-[4.15rem]">
                    Mientras llega <em className="font-semibold italic text-[#F2B705]">la ayuda</em>
                  </h1>
                  <p className="max-w-xl text-base leading-relaxed text-[#efe6d6] sm:text-lg">
                    Memoria comunitaria del huaico de marzo de 2023, testimonios vecinales organizados en video, guía preventiva y simulación en 2D para actuar antes de que baje la quebrada.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="#jicamarca"
                      className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904]"
                    >
                      <span>Explorar testimonios</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#juego"
                      className="liquid-glass-dark inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold text-white transition hover:bg-black/65"
                    >
                      <span>Jugar: Escapa del huaico</span>
                    </a>
                  </div>
                </div>

                <figure className="liquid-glass-dark editorial-card-static rounded-xl p-2.5 lg:col-span-6">
                  <div className="overflow-hidden rounded-lg bg-[#120e0c]">
                    <video
                      src={MEDIA_ASSETS.coverVideo}
                      poster={MEDIA_ASSETS.heroBg}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-1.5 pt-2.5 font-mono-tabular text-xs italic text-[#e3d7c3]">
                    Fig. 01 · Recorrido visual · San Antonio de Chaclla – Jicamarca.
                  </figcaption>
                </figure>
              </div>
            </motion.div>

            {/* Chapter 1 Photographic Banner (40.png) */}
            <ChapterBanner
              kicker="Capítulo 01 · 15 de marzo de 2023 · Anexo 22, sector El Valle"
              title="Cuando el huaico"
              emphasisWord="lo arrasó todo"
              subtitle="El descenso de lodo y piedras desde los cerros transformó en minutos la vida cotidiana de cientos de familias en Jicamarca."
              bgImage={MEDIA_ASSETS.cap1HeaderBg}
            />

            {/* Chapter 1 Editorial Narrative + 30.jpg + Balance 2023 */}
            <div className="mx-auto max-w-[1220px] space-y-10 px-5 py-10 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <ScrollReveal>
                  <p className="max-w-prose text-lg leading-relaxed text-[var(--ink-secondary)] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[var(--ink-primary)]">
                    Las lluvias intensas asociadas al ciclón Yaku activaron las quebradas que rodean Jicamarca. En cuestión de minutos, el lodo, las piedras y el agua turbia descendieron desde los cerros e invadieron calles, viviendas y el Centro de Salud El Valle.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                  <p className="max-w-prose text-base leading-relaxed text-[var(--ink-secondary)]">
                    En este recorrido interactivo, la <strong>Brigada Jicamarca</strong> te acompaña con preguntas vecinales en video, notas clave para comprender el territorio, recomendaciones de especialistas y un simulador 2D para entrenar la respuesta familiar.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.12}>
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
                </ScrollReveal>

                {/* CENEPRED Post-it updated to San Antonio de Chaclla */}
                <PostItCompanion item={CHAPTER_POSTITS.cap1Sjl} />
              </div>

              <div className="space-y-6 lg:col-span-5">
                {/* 30.jpg alongside narrative & Bienvenida */}
                <ScrollParallax distance={22}>
                  <ScrollReveal delay={0.08}>
                    <figure className="editorial-card overflow-hidden rounded-xl">
                      <img
                        src={MEDIA_ASSETS.cap1WelcomePhoto}
                        alt="Calles de Jicamarca en San Antonio de Chaclla y carpa de atención de emergencia"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <figcaption className="border-t border-[var(--border-hairline)] bg-[var(--surface-muted)]/75 px-4 py-2.5 font-mono-tabular text-xs text-[var(--ink-secondary)]">
                        Fig. 02 · Registro en campo · Sector El Valle, San Antonio de Chaclla.
                      </figcaption>
                    </figure>
                  </ScrollReveal>
                </ScrollParallax>

                <ScrollParallax distance={14}>
                  <ScrollReveal delay={0.14}>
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
                  </ScrollReveal>
                </ScrollParallax>
              </div>
            </div>

            {/* Interactive Poll */}
            <ScrollReveal delay={0.08}>
              <EmergencyPoll />
            </ScrollReveal>
            </div>
          </section>

          {/* ==================== CAPÍTULO 2 ==================== */}
          <section
            id="jicamarca"
            className="scroll-mt-16 border-b border-[var(--border-hairline)]"
          >
            {/* Chapter 2 Photographic Banner (50.png) */}
            <ChapterBanner
              kicker="Capítulo 02 · Memoria comunitaria (4 testimonios)"
              title="Testimonios de"
              emphasisWord="Jicamarca"
              subtitle="Selecciona cada pregunta para escuchar los relatos de las familias afectadas y desbloquear las notas contextuales sobre cómo viven los pobladores después de la emergencia."
              bgImage={MEDIA_ASSETS.cap2HeaderBg}
            />

            <div className="mx-auto max-w-[1220px] space-y-8 px-5 py-10 sm:px-8 lg:px-14">
              <ScrollReveal amount={0.05}>
                <TestimonialsSection />
              </ScrollReveal>

              {/* Post-it 15 de marzo de 2023 with 12.jpg on the right */}
              <PostItCompanion item={CHAPTER_POSTITS.cap2Balance} align="left" />
            </div>
          </section>

          {/* ==================== CAPÍTULO 3 ==================== */}
          <section
            id="mochila"
            className="scroll-mt-16 border-b border-[var(--border-hairline)]"
          >
            {/* Chapter 3 Photographic Banner (8.jpg) */}
            <ChapterBanner
              kicker="Capítulo 03 · Preparación previa"
              title="La voz del especialista y tu"
              emphasisWord="mochila de emergencia"
              subtitle="Antes de que suene la alerta, la diferencia entre improvisar y evacuar a tiempo está en preparar los suministros críticos del hogar."
              bgImage={MEDIA_ASSETS.cap3HeaderBg}
            />

            <div className="mx-auto max-w-[1220px] space-y-8 px-5 py-10 sm:px-8 lg:px-14">
            {/* Specialist 3 Pillars + Updated Mochila Video (X0aa-ILJ5pQ) */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <ScrollReveal className="editorial-card flex flex-col justify-between space-y-5 rounded-xl p-6 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#D97724]">
                    <Backpack className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                      Guía de preparación · 3 pilares
                    </span>
                  </div>
                  <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                    Explora los bloques esenciales recomendados para sobrevivir las primeras 24 horas tras la evacuación hacia una zona alta:
                  </p>

                  <div
                    className="flex flex-wrap gap-2"
                    role="tablist"
                    aria-label="Pilares de la mochila"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeBackpackTab === 'botiquin'}
                      onClick={() => setActiveBackpackTab('botiquin')}
                      className={`hover-zoom-card inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-bold ${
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
                      className={`hover-zoom-card inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-bold ${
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
                      className={`hover-zoom-card inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-bold ${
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
                </div>

                <p className="border-t border-[var(--border-hairline)] pt-3 font-mono-tabular text-xs text-[var(--ink-secondary)]">
                  Ubica la mochila cerca de la puerta de salida para evacuar sin demoras.
                </p>
              </ScrollReveal>

              {/* Updated Backpack Video: https://youtu.be/X0aa-ILJ5pQ */}
              <ScrollReveal delay={0.1} className="editorial-card editorial-card-static overflow-hidden rounded-xl lg:col-span-7">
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
                    src="https://www.youtube.com/embed/X0aa-ILJ5pQ?rel=0"
                    title="Cómo armar tu mochila de emergencia"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm">
                  <span className="text-[var(--ink-secondary)]">
                    Guía audiovisual para preparar suministros críticos en el hogar.
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Specialist Block: Brigadista Hermes Rodríguez (4 Native Videos + Exact Intro Copy) */}
            <ScrollReveal delay={0.08} amount={0.05} className="editorial-card editorial-card-static overflow-hidden rounded-2xl p-6 sm:p-8">
              <div className="mb-6 space-y-3 border-b border-[var(--border-hairline)] pb-5">
                <div className="flex items-center gap-2 text-[#D97724]">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                    Perspectiva especializada · Brigadista Hermes Rodríguez
                  </span>
                </div>
                <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                  Gestión de emergencias, salud y simulacros comunitarios
                </h3>
                <p className="max-w-4xl text-base leading-relaxed text-[var(--ink-secondary)]">
                  {HERMES_SPECIALIST_INTRO}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] lg:col-span-7">
                  <div className="aspect-video w-full bg-[#1a1714]">
                    <NativeVideoPlayer
                      key={activeHermesVideo.id}
                      src={activeHermesVideo.localVideo}
                      driveFileId={activeHermesVideo.driveFileId}
                      poster={MEDIA_ASSETS.cap3HeaderBg}
                      title={activeHermesVideo.title}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
                    <div>
                      <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                        {activeHermesVideo.orderLabel} · Hermes Rodríguez
                      </span>
                      <p className="mt-0.5 font-bold text-[var(--ink-primary)]">
                        {activeHermesVideo.title}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-xs font-medium text-[var(--ink-secondary)]">
                      Archivo documental · Jicamarca
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5">
                  {HERMES_VIDEOS.map((vid, idx) => {
                    const selected = idx === activeHermesIndex;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveHermesIndex(idx)}
                        className={`hover-zoom-card flex items-start gap-3 rounded-xl border p-4 text-left ${
                          selected
                            ? 'border-[#D97724] bg-[#F2B705] text-[#25211c] shadow-sm'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-page)] text-[var(--ink-primary)] hover:border-[#B78B62]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                            selected
                              ? 'bg-[#25211c] text-[#F2B705]'
                              : 'bg-[var(--surface-muted)] text-[var(--ink-primary)]'
                          }`}
                        >
                          <Play className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`font-mono-tabular text-[11px] font-bold uppercase tracking-widest ${
                              selected
                                ? 'text-[#25211c]/80'
                                : 'text-[#8B6247] dark:text-[#F2B705]'
                            }`}
                          >
                            {vid.orderLabel}
                          </span>
                          <p className="mt-0.5 text-sm font-bold leading-snug">{vid.title}</p>
                          <p
                            className={`mt-1 line-clamp-2 text-xs ${
                              selected ? 'text-[#25211c]/85' : 'text-[var(--ink-secondary)]'
                            }`}
                          >
                            {vid.question}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* 3 Post-its below Specialist & Mochila */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {CHAPTER_POSTITS.cap3List.map((note, idx) => (
                <ScrollReveal key={note.id} delay={idx * 0.08}>
                  <PostItCompanion item={note} />
                </ScrollReveal>
              ))}
            </div>
            </div>
          </section>

          {/* ==================== CAPÍTULO 4 ==================== */}
          <section
            id="juego"
            className="scroll-mt-16 border-b border-[var(--border-hairline)]"
          >
            {/* Chapter 4 Photographic Banner (20.jpg) */}
            <ChapterBanner
              kicker="Capítulo 04 · Videojuego interactivo en 2D"
              title="Escapa del"
              emphasisWord="huaico"
              subtitle="Pon a prueba lo aprendido en dos fases continuas: prepara tu mochila en 60 segundos dentro de un patio de Jicamarca y luego evacua cuesta arriba hacia la zona segura."
              bgImage={MEDIA_ASSETS.cap4HeaderBg}
            />

            <div className="mx-auto max-w-[1220px] space-y-8 px-5 py-10 sm:px-8 lg:px-14">
              <ScrollReveal amount={0.05}>
                <EscapeHuaicoGame />
              </ScrollReveal>

              {/* 3 Post-its below the Game */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {CHAPTER_POSTITS.cap4List.map((note, idx) => (
                  <ScrollReveal key={note.id} delay={idx * 0.08}>
                    <PostItCompanion item={note} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ==================== CAPÍTULO 5 + CIERRE ==================== */}
          <section id="rutas" className="scroll-mt-16">
            {/* Chapter 5 Full-Bleed Photographic Banner (23.jpg) */}
            <ChapterBanner
              kicker="Capítulo 05 · Territorio y prevención futura"
              title="Rutas de evacuación en"
              emphasisWord="Anexo 22"
              subtitle="Explora el plano interactivo de El Valle en Jicamarca (-11.880209, -76.953531) para distinguir los ejes de quebrada peligrosos y los puntos altos de encuentro vecinal."
              bgImage={MEDIA_ASSETS.cap5HeaderBg}
            >
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#mapa-evacuacion"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Ver mapa interactivo</span>
                </a>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#d4c7b2]">
                  Balance de marzo de 2023 · Jicamarca
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-8 sm:gap-12">
                  <div className="flex items-center gap-3">
                    <Home className="h-5 w-5 text-[#F2B705]" aria-hidden="true" />
                    <div>
                      <span className="font-serif text-3xl font-black leading-none text-white sm:text-4xl">
                        500
                      </span>
                      <p className="mt-1 text-xs text-[#e5dbc8]">Viviendas afectadas</p>
                    </div>
                  </div>
                  <div className="hidden h-10 w-px bg-white/15 sm:block" aria-hidden="true" />
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-[#F2B705]" aria-hidden="true" />
                    <div>
                      <span className="font-serif text-3xl font-black leading-none text-[#F2B705] sm:text-4xl">
                        +3 500
                      </span>
                      <p className="mt-1 text-xs text-[#e5dbc8]">Personas damnificadas</p>
                    </div>
                  </div>
                </div>
              </div>
            </ChapterBanner>

            <div className="mx-auto max-w-[1220px] space-y-10 px-5 py-10 sm:px-8 lg:px-14">
              <ScrollReveal amount={0.05}>
                <div id="mapa-evacuacion" className="scroll-mt-20">
                  <EvacuationMap />
                </div>
              </ScrollReveal>

              {/* Post-it ENFEN 2026 - 2027 with 5.jpg on right */}
              <PostItCompanion item={CHAPTER_POSTITS.cap5Enfen} align="left" />
            </div>

            {/* Final Closing Section with Looping Full-Bleed Background Video + Typography */}
            <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden border-t border-white/10 bg-[#110d0a] px-6 py-16 text-center text-[#fbf4e4] sm:min-h-[560px] sm:px-10 sm:py-24">
              <video
                src={MEDIA_ASSETS.finalVideo}
                poster={MEDIA_ASSETS.cap5HeaderBg}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d0a08]/75 via-[#120d0a]/52 to-[#0b0806]/85"
              />

              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.965 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.16 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mx-auto max-w-4xl space-y-6"
              >
                <span className="liquid-glass-dark inline-block rounded-md px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
                  Cierre del documental · Prevención comunitaria
                </span>

                <h2 className="text-4xl font-black leading-[1.02] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
                  El desastre <em className="font-semibold italic text-[#F2B705]">no avisa.</em>
                </h2>

                <div
                  aria-hidden="true"
                  className="mx-auto h-[2px] w-24 bg-[#F2B705]/85 shadow-sm"
                />

                <p className="font-mono-tabular text-sm font-bold uppercase tracking-[0.2em] text-[#fbf4e4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
                  MANTENTE PREPARADO Y ARMA TU MOCHILA DE EMERGENCIA.
                </p>

                <div className="pt-3">
                  <a
                    href="#inicio"
                    className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#25211c] shadow-lg transition hover:bg-[#e0a904]"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    <span>Volver al inicio</span>
                  </a>
                </div>
              </motion.div>
            </section>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#473f36] bg-[#211d18] px-6 py-6 text-center text-sm text-[#e5dbc8]">
        Mientras llega la ayuda · Webdocumental interactivo sobre los huaicos en Jicamarca (Anexo 22, sector El Valle · San Antonio de Chaclla)
      </footer>
    </div>
    </MotionConfig>
  );
}
