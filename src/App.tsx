import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Backpack,
  Compass,
  ExternalLink,
  Eye,
  FileText,
  Headphones,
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
import { AnimatePresence, motion, MotionConfig, useScroll, useTransform } from 'motion/react';
import { BrigadaAvatar, PostItCompanion } from './components/BrigadaAvatar';
import { ComicReader } from './components/ComicReader';
import { EmergencyQuiz } from './components/EmergencyQuiz';
import { EscapeHuaicoGame } from './components/EscapeHuaicoGame';
import { EvacuationMap } from './components/EvacuationMap';
import { NativeVideoPlayer } from './components/NativeVideoPlayer';
import { PadletJicamarcaMap } from './components/PadletJicamarcaMap';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  CHAPTERS,
  CHAPTER_POSTITS,
  HERMES_SPECIALIST_INTRO,
  MEDIA_ASSETS,
  VIDEOS,
} from './data/webdocData';

const HERMES_VIDEOS = VIDEOS.filter((v) => v.id.startsWith('hermes-'));

type ChapterId = (typeof CHAPTERS)[number]['id'];

const CHAPTER_MAX_STEPS: Record<ChapterId, number> = {
  inicio: 4,
  jicamarca: 2,
  mochila: 3,
  juego: 2,
  rutas: 3,
};

const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  amount?: number;
  className?: string;
}> = ({ children, delay = 0, amount = 0.08, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 34, scale: 0.965 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: false, amount }}
    transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const ProgressiveStage: React.FC<{
  visible: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ visible, children, className = '' }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const wasVisibleRef = useRef(visible);

  useEffect(() => {
    if (!wasVisibleRef.current && visible && stageRef.current) {
      const timer = window.setTimeout(() => {
        stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 90);
      wasVisibleRef.current = true;
      return () => window.clearTimeout(timer);
    }
    wasVisibleRef.current = visible;
  }, [visible]);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ScrollParallax: React.FC<{
  children: React.ReactNode;
  distance?: number;
  className?: string;
}> = ({ children, distance = 22, className = '' }) => {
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
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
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
  const [activeChapter, setActiveChapter] = useState<ChapterId>('inicio');
  const [chapterSteps, setChapterSteps] = useState<Record<ChapterId, number>>({
    inicio: 0,
    jicamarca: 0,
    mochila: 0,
    juego: 0,
    rutas: 0,
  });
  const [unlockedChapters, setUnlockedChapters] = useState<Record<ChapterId, boolean>>({
    inicio: true,
    jicamarca: false,
    mochila: false,
    juego: false,
    rutas: false,
  });
  const [podcastAutoPlay, setPodcastAutoPlay] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeBackpackTab, setActiveBackpackTab] = useState<
    'botiquin' | 'documentos' | 'alimentos'
  >('botiquin');
  const [activeHermesIndex, setActiveHermesIndex] = useState(0);
  const [hermesAutoPlay, setHermesAutoPlay] = useState(false);
  const [mapViewTab, setMapViewTab] = useState<'padlet' | 'plano'>('padlet');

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

      let current: ChapterId = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        if (!unlockedChapters[ch.id]) continue;
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) {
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
  }, [unlockedChapters]);

  const jumpToChapter = useCallback((chapterId: ChapterId, revealAll = false) => {
    setUnlockedChapters((prev) => ({ ...prev, [chapterId]: true }));
    if (revealAll) {
      setChapterSteps((prev) => ({
        ...prev,
        [chapterId]: CHAPTER_MAX_STEPS[chapterId],
      }));
      if (chapterId === 'inicio') {
        setPodcastAutoPlay(true);
      }
    }
    setActiveChapter(chapterId);
    window.setTimeout(() => {
      const el = document.getElementById(chapterId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, []);

  const advanceNarrative = useCallback(() => {
    const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);
    const currentId = CHAPTERS[Math.max(0, currentIdx)].id;
    const currentStep = chapterSteps[currentId];
    const maxStep = CHAPTER_MAX_STEPS[currentId];

    if (currentStep < maxStep) {
      const nextStep = currentStep + 1;
      setChapterSteps((prev) => ({ ...prev, [currentId]: nextStep }));
      if (currentId === 'inicio' && nextStep >= 1) {
        setPodcastAutoPlay(true);
      }
      return;
    }

    if (currentIdx < CHAPTERS.length - 1) {
      const nextChapterId = CHAPTERS[currentIdx + 1].id;
      setUnlockedChapters((prev) => ({ ...prev, [nextChapterId]: true }));
      setChapterSteps((prev) => ({ ...prev, [nextChapterId]: 0 }));
      setActiveChapter(nextChapterId);
      window.setTimeout(() => {
        const el = document.getElementById(nextChapterId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    }
  }, [activeChapter, chapterSteps]);

  const revealAllChapter = useCallback(() => {
    setUnlockedChapters({
      inicio: true,
      jicamarca: true,
      mochila: true,
      juego: true,
      rutas: true,
    });
    setChapterSteps({
      inicio: CHAPTER_MAX_STEPS.inicio,
      jicamarca: CHAPTER_MAX_STEPS.jicamarca,
      mochila: CHAPTER_MAX_STEPS.mochila,
      juego: CHAPTER_MAX_STEPS.juego,
      rutas: CHAPTER_MAX_STEPS.rutas,
    });
    setPodcastAutoPlay(true);
  }, []);

  const handleMainSurfaceClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (
      target.closest(
        'a, button, input, select, textarea, video, audio, iframe, canvas, [role="button"], [role="tab"], [data-interactive-stop="true"]'
      )
    ) {
      return;
    }
    advanceNarrative();
  };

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

  const handleHermesVideoEnded = () => {
    setActiveHermesIndex((prev) => (prev + 1) % HERMES_VIDEOS.length);
    setHermesAutoPlay(true);
  };

  const currentChapterIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentStep = chapterSteps[activeChapter];
  const currentMaxStep = CHAPTER_MAX_STEPS[activeChapter];
  const isAtChapterEnd = currentStep >= currentMaxStep;
  const hasNextChapter = currentChapterIndex < CHAPTERS.length - 1;
  const nextChapterLabel = hasNextChapter
    ? CHAPTERS[currentChapterIndex + 1].label
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="editorial-texture-grain min-h-screen bg-[var(--surface-page)] text-[var(--ink-primary)] transition-colors duration-200">
        {/* Top Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 z-50 h-1 bg-[#25211c] transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />

        {/* Horizontal Yellow Header & Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-[#d99b04] bg-[#F2B705] text-[#25211c] shadow-sm">
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                jumpToChapter('inicio');
              }}
              className="flex shrink-0 items-center text-left"
            >
              <span className="text-base font-black tracking-tight text-[#25211c] sm:text-xl lg:text-2xl">
                ¡PREPÁRATE ANTE HUAICOS!
              </span>
            </a>

            <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:gap-4 lg:gap-6">
              <nav
                aria-label="Capítulos del webdocumental"
                className="flex items-center gap-3 overflow-x-auto py-0.5 sm:gap-5"
              >
                {CHAPTERS.map((ch) => {
                  const isActive = activeChapter === ch.id;
                  return (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        jumpToChapter(ch.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`shrink-0 whitespace-nowrap text-xs transition sm:text-sm ${
                        isActive
                          ? 'font-black text-[#25211c] underline decoration-2 underline-offset-4'
                          : 'font-semibold text-[#25211c]/80 hover:text-[#25211c] hover:underline hover:underline-offset-4'
                      }`}
                    >
                      {ch.label}
                    </a>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#25211c] px-2.5 py-1.5 text-xs font-bold text-[#F2B705] shadow-xs transition hover:opacity-90"
              >
                {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span className="hidden xl:inline">{dark ? 'Claro' : 'Oscuro'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Full-Width Main Content with Click-by-Click Narrative Progression */}
        <main onClick={handleMainSurfaceClick} className="min-w-0 cursor-pointer pb-20">
          {/* ==================== CAPÍTULO 1: INTRODUCCIÓN ==================== */}
          <section
            id="inicio"
            className="scroll-mt-16 border-b border-[var(--border-hairline)]"
          >
            {/* Full-bleed Hero Cover */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="editorial-banner-bleed px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14 lg:py-20"
              style={{
                backgroundImage: `linear-gradient(96deg, rgba(16, 12, 9, 0.94) 0%, rgba(22, 16, 12, 0.78) 50%, rgba(16, 12, 9, 0.38) 100%), url('${MEDIA_ASSETS.heroBg}')`,
              }}
            >
              <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div
                  className={`space-y-5 ${
                    chapterSteps.inicio >= 1 ? 'lg:col-span-6' : 'lg:col-span-9'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#F2B705]" />
                    <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
                      Jicamarca · Anexo 22 · Webdocumental interactivo
                    </p>
                  </div>
                  <h1 className="text-4xl font-black leading-[1.01] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                    Mientras llega <em className="font-semibold italic text-[#F2B705]">la ayuda</em>
                  </h1>
                  <p className="max-w-xl text-base leading-relaxed text-[#efe6d6] sm:text-lg">
                    Memoria comunitaria del huaico de marzo de 2023, testimonios vecinales organizados en video, guía preventiva y simulación en 2D para actuar antes de que baje la quebrada.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    {chapterSteps.inicio === 0 && (
                      <button
                        type="button"
                        onClick={advanceNarrative}
                        className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904]"
                      >
                        <span>Comenzar recorrido</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                    <a
                      href="#jicamarca"
                      onClick={(e) => {
                        e.preventDefault();
                        jumpToChapter('jicamarca');
                      }}
                      className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904]"
                    >
                      <span>Explorar testimonios</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#juego"
                      onClick={(e) => {
                        e.preventDefault();
                        jumpToChapter('juego');
                      }}
                      className="liquid-glass-dark inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold text-white transition hover:bg-black/65"
                    >
                      <span>Jugar: Prepara tu mochila</span>
                    </a>
                  </div>
                </div>

                {/* Stage 1 of Intro: Cover Video + SoundCloud Podcast in Bottom-Right */}
                {chapterSteps.inicio >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4 lg:col-span-6"
                    data-interactive-stop="true"
                  >
                    <figure className="liquid-glass-dark editorial-card-static rounded-xl p-2.5">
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

                    {/* Podcast SoundCloud Embed in Bottom-Right */}
                    <div className="liquid-glass-dark editorial-card-static rounded-xl p-3">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[#F2B705]">
                          <Headphones className="h-4 w-4" aria-hidden="true" />
                          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest">
                            Podcast · ¿Qué pasa en Jicamarca?
                          </span>
                        </div>
                        <span className="font-mono-tabular text-[10px] text-[#e3d7c3]">
                          Audio documental
                        </span>
                      </div>
                      <div className="overflow-hidden rounded-lg bg-black/40">
                        <iframe
                          width="100%"
                          height="166"
                          scrolling="no"
                          frameBorder="no"
                          allow="autoplay; encrypted-media"
                          title="Podcast: ¿Qué pasa en Jicamarca? - Mientras llega la Ayuda"
                          src={`https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2451211566&color=%23ff5500&auto_play=${
                            podcastAutoPlay ? 'true' : 'false'
                          }&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`}
                        />
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-2 text-[10px] text-[#cccccc]">
                        <a
                          href="https://soundcloud.com/mientras-llega-la-ayuda"
                          title="Mientras llega la Ayuda"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Mientras llega la Ayuda
                        </a>
                        <span>·</span>
                        <a
                          href="https://soundcloud.com/mientras-llega-la-ayuda/qu-pasa-en-jicamarca"
                          title="¿Qué pasa en Jicamarca?"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          ¿Qué pasa en Jicamarca?
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Stage 2 of Intro: Chapter 1 Photographic Banner */}
            <ProgressiveStage visible={chapterSteps.inicio >= 2}>
              <ChapterBanner
                kicker="Capítulo 01 · 15 de marzo de 2023 · Anexo 22, sector El Valle"
                title="Cuando el huaico"
                emphasisWord="lo arrasó todo"
                subtitle="El descenso de lodo y piedras desde los cerros transformó en minutos la vida cotidiana de cientos de familias en Jicamarca."
                bgImage={MEDIA_ASSETS.cap1HeaderBg}
              />
            </ProgressiveStage>

            {/* Stage 3 & 4 of Intro: Narrative + Quiz */}
            {chapterSteps.inicio >= 3 && (
              <div className="mx-auto max-w-[1320px] space-y-10 px-5 py-10 sm:px-8 lg:px-14">
                <ProgressiveStage visible={chapterSteps.inicio >= 3}>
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

                      <PostItCompanion item={CHAPTER_POSTITS.cap1Sjl} />
                    </div>

                    <div className="space-y-6 lg:col-span-5">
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
                </ProgressiveStage>

                {/* Stage 4: Interactive Quiz replacing Poll */}
                <ProgressiveStage visible={chapterSteps.inicio >= 4}>
                  <EmergencyQuiz />
                </ProgressiveStage>
              </div>
            )}
          </section>

          {/* ==================== CAPÍTULO 2: TESTIMONIOS ==================== */}
          {unlockedChapters.jicamarca && (
            <section
              id="jicamarca"
              className="scroll-mt-16 border-b border-[var(--border-hairline)]"
            >
              {/* Stage 0: Banner / Title first */}
              <ChapterBanner
                kicker="Capítulo 02 · Memoria comunitaria (4 testimonios)"
                title="Testimonios de"
                emphasisWord="Jicamarca"
                subtitle="Selecciona cada pregunta para escuchar los relatos de las familias afectadas y desbloquear las notas contextuales sobre cómo viven los pobladores después de la emergencia."
                bgImage={MEDIA_ASSETS.cap2HeaderBg}
              />

              {chapterSteps.jicamarca >= 1 && (
                <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-8 sm:px-8 lg:px-12">
                  {/* Stage 1: Prominent Video Player + Auto-advance */}
                  <ProgressiveStage visible={chapterSteps.jicamarca >= 1}>
                    <TestimonialsSection />
                  </ProgressiveStage>

                  {/* Stage 2: Balance Post-it */}
                  <ProgressiveStage visible={chapterSteps.jicamarca >= 2}>
                    <PostItCompanion item={CHAPTER_POSTITS.cap2Balance} align="left" />
                  </ProgressiveStage>
                </div>
              )}
            </section>
          )}

          {/* ==================== CAPÍTULO 3: ESPECIALISTA ==================== */}
          {unlockedChapters.mochila && (
            <section
              id="mochila"
              className="scroll-mt-16 border-b border-[var(--border-hairline)]"
            >
              {/* Stage 0: Banner / Title first */}
              <ChapterBanner
                kicker="Capítulo 03 · Preparación previa"
                title="La voz del especialista y tu"
                emphasisWord="mochila de emergencia"
                subtitle="Antes de que suene la alerta, la diferencia entre improvisar y evacuar a tiempo está en preparar los suministros críticos del hogar."
                bgImage={MEDIA_ASSETS.cap3HeaderBg}
              />

              {chapterSteps.mochila >= 1 && (
                <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-8 sm:px-8 lg:px-12">
                  {/* Stage 1: Wider Screen Layout — Pillars (4) + Video (8) */}
                  <ProgressiveStage visible={chapterSteps.mochila >= 1}>
                    <div
                      data-interactive-stop="true"
                      className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                    >
                      <div className="editorial-card flex flex-col justify-between space-y-5 rounded-xl p-5 sm:p-6 lg:col-span-4">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-[#D97724]">
                            <Backpack className="h-5 w-5" aria-hidden="true" />
                            <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                              Guía de preparación · 3 pilares
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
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
                              className={`hover-zoom-card inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold sm:text-sm ${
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
                              className={`hover-zoom-card inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold sm:text-sm ${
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
                              className={`hover-zoom-card inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold sm:text-sm ${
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
                            <h3 className="text-base font-bold sm:text-lg">
                              {backpackDetails[activeBackpackTab].title}
                            </h3>
                            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {backpackDetails[activeBackpackTab].items.map((line) => (
                                <li key={line}>• {line}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <p className="border-t border-[var(--border-hairline)] pt-3 font-mono-tabular text-xs text-[var(--ink-secondary)]">
                          Ubica la mochila cerca de la puerta de salida para evacuar sin demoras.
                        </p>
                      </div>

                      <div className="editorial-card editorial-card-static overflow-hidden rounded-xl lg:col-span-8">
                        <div className="border-b border-[var(--border-hairline)] bg-[var(--surface-muted)] px-5 py-3">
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
                        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
                          <span className="text-[var(--ink-secondary)]">
                            Guía audiovisual para preparar suministros críticos en el hogar.
                          </span>
                        </div>
                      </div>
                    </div>
                  </ProgressiveStage>

                  {/* Stage 2: Hermes Rodríguez — Prominent Video (8 cols) + Playlist (4 cols) + Auto-advance */}
                  <ProgressiveStage visible={chapterSteps.mochila >= 2}>
                    <div
                      data-interactive-stop="true"
                      className="editorial-card editorial-card-static overflow-hidden rounded-2xl p-5 sm:p-7"
                    >
                      <div className="mb-5 space-y-2.5 border-b border-[var(--border-hairline)] pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[#D97724]">
                          <div className="flex items-center gap-2">
                            <Stethoscope className="h-5 w-5" aria-hidden="true" />
                            <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
                              Perspectiva especializada · Brigadista Hermes Rodríguez
                            </span>
                          </div>
                          <span className="font-mono-tabular text-[11px] font-semibold text-[var(--ink-secondary)]">
                            Reproducción continua automática
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                          Gestión de emergencias, salud y simulacros comunitarios
                        </h3>
                        <p className="max-w-5xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                          {HERMES_SPECIALIST_INTRO}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                        <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] lg:col-span-8">
                          <div className="aspect-video w-full bg-[#1a1714]">
                            <NativeVideoPlayer
                              key={activeHermesVideo.id}
                              src={activeHermesVideo.localVideo}
                              driveFileId={activeHermesVideo.driveFileId}
                              poster={MEDIA_ASSETS.cap3HeaderBg}
                              title={activeHermesVideo.title}
                              autoPlay={hermesAutoPlay}
                              onEnded={handleHermesVideoEnded}
                            />
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm">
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

                        <div className="flex flex-col justify-between gap-2.5 lg:col-span-4">
                          {HERMES_VIDEOS.map((vid, idx) => {
                            const selected = idx === activeHermesIndex;
                            return (
                              <button
                                key={vid.id}
                                type="button"
                                onClick={() => {
                                  setActiveHermesIndex(idx);
                                  setHermesAutoPlay(true);
                                }}
                                className={`hover-zoom-card flex items-start gap-3 rounded-xl border p-3.5 text-left ${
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
                                  <p className="mt-0.5 text-sm font-bold leading-snug">
                                    {vid.title}
                                  </p>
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
                    </div>
                  </ProgressiveStage>

                  {/* Stage 3: 3 Post-its */}
                  <ProgressiveStage visible={chapterSteps.mochila >= 3}>
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                      {CHAPTER_POSTITS.cap3List.map((note) => (
                        <PostItCompanion key={note.id} item={note} />
                      ))}
                    </div>
                  </ProgressiveStage>
                </div>
              )}
            </section>
          )}

          {/* ==================== CAPÍTULO 4: PREPARA TU MOCHILA + HISTORIETA ==================== */}
          {unlockedChapters.juego && (
            <section
              id="juego"
              className="scroll-mt-16 border-b border-[var(--border-hairline)]"
            >
              {/* Stage 0: Renamed Banner */}
              <ChapterBanner
                kicker="Capítulo 04 · Simulador 2D e Historieta interactiva"
                title="Prepara tu"
                emphasisWord="mochila"
                subtitle="Pon a prueba lo aprendido en dos fases continuas: prepara tu mochila en 60 segundos dentro de un patio de Jicamarca y explora la historieta «Jicamarca frente a los huaicos» haciendo clic para cambiar de página."
                bgImage={MEDIA_ASSETS.cap4HeaderBg}
              />

              {chapterSteps.juego >= 1 && (
                <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-8 sm:px-8 lg:px-12">
                  {/* Stage 1: Game + Click-to-flip Comic side-by-side */}
                  <ProgressiveStage visible={chapterSteps.juego >= 1}>
                    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
                      <div data-interactive-stop="true" className="xl:col-span-7">
                        <EscapeHuaicoGame />
                      </div>
                      <div className="xl:col-span-5">
                        <ComicReader />
                      </div>
                    </div>
                  </ProgressiveStage>

                  {/* Stage 2: 3 Post-its */}
                  <ProgressiveStage visible={chapterSteps.juego >= 2}>
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                      {CHAPTER_POSTITS.cap4List.map((note) => (
                        <PostItCompanion key={note.id} item={note} />
                      ))}
                    </div>
                  </ProgressiveStage>
                </div>
              )}
            </section>
          )}

          {/* ==================== CAPÍTULO 5: RUTAS + PADLET JICAMARCA EN ACCIÓN + CIERRE ==================== */}
          {unlockedChapters.rutas && (
            <section id="rutas" className="scroll-mt-16">
              {/* Stage 0: Banner */}
              <ChapterBanner
                kicker="Capítulo 05 · Territorio y prevención futura"
                title="Rutas de evacuación en"
                emphasisWord="Anexo 22"
                subtitle="Explora el mapa colaborativo de Jicamarca en acción y el plano de evacuación de El Valle (-11.880209, -76.953531) para distinguir las quebradas peligrosas y las rutas seguras."
                bgImage={MEDIA_ASSETS.cap5HeaderBg}
              >
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#mapa-evacuacion"
                    onClick={(e) => {
                      e.preventDefault();
                      if (chapterSteps.rutas < 1) {
                        setChapterSteps((prev) => ({ ...prev, rutas: 1 }));
                      }
                      window.setTimeout(() => {
                        document
                          .getElementById('mapa-evacuacion')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 80);
                    }}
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

              {chapterSteps.rutas >= 1 && (
                <div className="mx-auto max-w-[1380px] space-y-10 px-4 py-8 sm:px-8 lg:px-12">
                  {/* Stage 1: Padlet Satellite Map "JICAMARCA EN ACCIÓN" + Plano de evacuación tab */}
                  <ProgressiveStage visible={chapterSteps.rutas >= 1}>
                    <div id="mapa-evacuacion" data-interactive-stop="true" className="scroll-mt-20 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1 shadow-xs">
                          <button
                            type="button"
                            onClick={() => setMapViewTab('padlet')}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                              mapViewTab === 'padlet'
                                ? 'bg-[#F2B705] text-[#25211c]'
                                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-muted)]'
                            }`}
                          >
                            <MapPin className="h-4 w-4" aria-hidden="true" />
                            <span>Mapa satelital · Jicamarca en acción</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setMapViewTab('plano')}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                              mapViewTab === 'plano'
                                ? 'bg-[#F2B705] text-[#25211c]'
                                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-muted)]'
                            }`}
                          >
                            <Compass className="h-4 w-4" aria-hidden="true" />
                            <span>Plano topográfico · Anexo 22</span>
                          </button>
                        </div>
                      </div>

                      {mapViewTab === 'padlet' ? <PadletJicamarcaMap /> : <EvacuationMap />}
                    </div>
                  </ProgressiveStage>

                  {/* Stage 2: ENFEN Post-it */}
                  <ProgressiveStage visible={chapterSteps.rutas >= 2}>
                    <PostItCompanion item={CHAPTER_POSTITS.cap5Enfen} align="left" />
                  </ProgressiveStage>
                </div>
              )}

              {/* Stage 3: Final Closing Section with Looping Background Video */}
              <ProgressiveStage visible={chapterSteps.rutas >= 3}>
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
                        onClick={(e) => {
                          e.preventDefault();
                          jumpToChapter('inicio');
                        }}
                        className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#25211c] shadow-lg transition hover:bg-[#e0a904]"
                      >
                        <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        <span>Volver al inicio</span>
                      </a>
                    </div>
                  </motion.div>
                </section>
              </ProgressiveStage>
            </section>
          )}
        </main>

        {/* Floating Progressive Click Navigation Controller */}
        <div
          data-interactive-stop="true"
          className="fixed right-4 bottom-4 left-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-2 rounded-full border border-[#F2B705]/50 bg-[#1d1915]/92 px-3.5 py-2 text-[#fbf4e4] shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5 pl-1">
            <span className="font-mono-tabular rounded-full bg-[#F2B705] px-2 py-0.5 text-[11px] font-black text-[#25211c]">
              {CHAPTERS[Math.max(0, currentChapterIndex)].code}
            </span>
            <span className="text-xs font-semibold sm:text-sm">
              Paso {currentStep + 1} / {currentMaxStep + 1}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={revealAllChapter}
              title="Mostrar todo el recorrido completo"
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-1.5 text-[11px] font-bold text-[#e5dbc8] transition hover:bg-white/10"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Ver todo</span>
            </button>

            {(!isAtChapterEnd || hasNextChapter) && (
              <button
                type="button"
                onClick={advanceNarrative}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B705] px-3.5 py-1.5 text-xs font-bold text-[#25211c] shadow-xs transition hover:bg-[#e0a904] sm:text-sm"
              >
                <span>
                  {isAtChapterEnd && nextChapterLabel
                    ? `Siguiente: ${nextChapterLabel}`
                    : 'Clic para continuar'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#473f36] bg-[#211d18] px-6 py-6 pb-20 text-center text-sm text-[#e5dbc8]">
          Mientras llega la ayuda · Webdocumental interactivo sobre los huaicos en Jicamarca (Anexo 22, sector El Valle · San Antonio de Chaclla)
        </footer>
      </div>
    </MotionConfig>
  );
}
