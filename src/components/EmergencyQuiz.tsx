import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    q: '¿Qué es un huaico?',
    options: [
      'Un movimiento de agua limpia que ocurre únicamente en los ríos',
      'Un flujo rápido de agua, lodo, rocas y otros materiales que desciende por una quebrada o ladera',
      'Una inundación causada exclusivamente por el desborde del mar',
      'Un fenómeno que solo ocurre en zonas cubiertas de nieve',
    ],
    correct: 1,
    explanation:
      'Un huaico es un flujo de lodo, agua y materiales como piedras que puede descender con fuerza por quebradas y cauces.',
  },
  {
    q: 'Si escuchas un ruido fuerte y observas un flujo de lodo o piedras que baja por una quebrada, ¿qué debes hacer?',
    options: [
      'Acercarte para grabarlo',
      'Cruzar rápidamente el cauce',
      'Alejarte de inmediato hacia una zona segura, siguiendo las rutas señalizadas',
      'Esperar junto a la quebrada para ver qué sucede',
    ],
    correct: 2,
    explanation:
      'Aléjate de quebradas y cauces. No intentes cruzar el flujo ni acercarte para observarlo o grabarlo.',
  },
  {
    q: '¿Para qué sirve un plan familiar de emergencia?',
    options: [
      'Para decidir quién se queda en casa durante el huaico',
      'Para organizar cómo actuar, dónde reunirse y cómo comunicarse si ocurre una emergencia',
      'Para reemplazar las indicaciones de las autoridades',
      'Para evitar tener que preparar una mochila de emergencia',
    ],
    correct: 1,
    explanation:
      'El plan familiar permite acordar rutas, puntos de encuentro, responsabilidades y formas de comunicación.',
  },
  {
    q: '¿Qué elementos son importantes en una mochila para emergencias?',
    options: [
      'Solo ropa y objetos de entretenimiento',
      'Agua, alimentos no perecibles, linterna, radio, botiquín y artículos esenciales',
      'Únicamente documentos y dinero',
      'Objetos pesados que puedan servir para construir una barrera',
    ],
    correct: 1,
    explanation:
      'La mochila debe contener artículos básicos para atender necesidades durante las primeras horas de una emergencia. Adáptala a las necesidades de tu familia.',
  },
  {
    q: '¿Cuál es la mejor decisión si las autoridades indican evacuar?',
    options: [
      'Esperar a que los vecinos salgan primero',
      'Regresar por objetos de valor',
      'Evacuar por la ruta indicada hacia la zona segura',
      'Dirigirte hacia el cauce para comprobar el nivel del agua',
    ],
    correct: 2,
    explanation:
      'Evacúa sin demora por la ruta establecida. No regreses por pertenencias ni te acerques a los cauces.',
  },
];

const REWARD_ALTS = [
  '¡Lo hiciste bien!',
  '¡Sabes cómo actuar!',
  '¡Tu familia cuenta contigo!',
  '¡Tu mochila hace la diferencia!',
  '¡Un paso más hacia una evacuación segura!',
];

interface YTPlayerInstance {
  setVolume: (volume: number) => void;
  playVideo: () => void;
  destroy?: () => void;
}

interface YTGlobal {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      width: string;
      height: string;
      videoId: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (event: { target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
    backgroundMusicPlayer?: YTPlayerInstance;
    webkitAudioContext?: typeof AudioContext;
  }
}

const RewardIllustration: React.FC<{ index: number }> = ({ index }) => {
  const alt = REWARD_ALTS[index] ?? REWARD_ALTS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-3 block w-full overflow-hidden rounded-[18px]"
      role="img"
      aria-label={alt}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 560 160"
        className="block h-auto w-full"
      >
        <rect width="560" height="160" rx="18" fill="#173b35" />
        <circle cx="81" cy="80" r="67" fill="#24594d" />

        {index === 0 && (
          <>
            <path d="M24 92 65 35 90 69 112 44 150 92Z" fill="#78968a" />
            <path
              d="M18 105 Q60 80 94 107 T155 112"
              fill="none"
              stroke="#e3a447"
              strokeWidth="12"
            />
            <text
              x="185"
              y="70"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              ¡Lo hiciste bien!
            </text>
          </>
        )}

        {index === 1 && (
          <>
            <path
              d="M20 106 66 61 91 86 145 28"
              fill="none"
              stroke="#e3a447"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M111 28H145V62"
              fill="none"
              stroke="#e3a447"
              strokeWidth="10"
            />
            <text
              x="185"
              y="70"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              ¡Sabes cómo actuar!
            </text>
          </>
        )}

        {index === 2 && (
          <>
            <g fill="#e3a447">
              <circle cx="48" cy="43" r="17" />
              <circle cx="105" cy="43" r="17" />
              <circle cx="77" cy="76" r="12" />
              <rect x="29" y="65" width="37" height="54" rx="16" />
              <rect x="87" y="65" width="37" height="54" rx="16" />
              <rect x="64" y="91" width="26" height="35" rx="12" />
            </g>
            <text
              x="185"
              y="70"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              ¡Tu familia cuenta
            </text>
            <text
              x="185"
              y="101"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              contigo!
            </text>
          </>
        )}

        {index === 3 && (
          <>
            <rect
              x="43"
              y="35"
              width="76"
              height="91"
              rx="20"
              fill="#e3a447"
            />
            <path
              d="M65 35V25Q81 9 97 25V35"
              fill="none"
              stroke="#e3a447"
              strokeWidth="8"
            />
            <rect
              x="55"
              y="78"
              width="52"
              height="35"
              rx="8"
              fill="#f3efe5"
            />
            <path
              d="M81 84V107M70 95H92"
              stroke="#24594d"
              strokeWidth="6"
            />
            <text
              x="185"
              y="70"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              ¡Tu mochila hace la
            </text>
            <text
              x="185"
              y="101"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              diferencia!
            </text>
          </>
        )}

        {index >= 4 && (
          <>
            <rect
              x="30"
              y="25"
              width="103"
              height="100"
              rx="12"
              fill="#f3efe5"
            />
            <path
              d="M49 75H112M88 51 112 75 88 99"
              fill="none"
              stroke="#24594d"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="185"
              y="70"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              ¡Un paso más hacia una
            </text>
            <text
              x="185"
              y="101"
              fill="#fffdf8"
              fontSize="25"
              fontWeight="800"
            >
              evacuación segura!
            </text>
          </>
        )}

        <circle cx="530" cy="25" r="13" fill="#e3a447" />
        <path
          d="m524 25 4 4 8-9"
          stroke="#173b35"
          strokeWidth="3"
          fill="none"
        />
      </svg>
    </motion.div>
  );
};

type QuizScreen = 'intro' | 'question' | 'result';

const QUESTION_DURATION = 15;

export const EmergencyQuiz: React.FC = () => {
  const [screen, setScreen] = useState<QuizScreen>('intro');
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_DURATION);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicRequestedRef = useRef(false);
  const musicMountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);

  const answered = selectedIndex !== null || timedOut;
  const item = QUESTIONS[current];

  // Mount hidden YouTube IFrame API player for background music (ldjZKkcu5_k)
  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !musicMountRef.current || !window.YT?.Player || playerRef.current) {
        return;
      }
      const player = new window.YT.Player(musicMountRef.current, {
        width: '1',
        height: '1',
        videoId: 'ldjZKkcu5_k',
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: 'ldjZKkcu5_k',
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            window.backgroundMusicPlayer = event.target;
            event.target.setVolume(100);
            if (musicRequestedRef.current) {
              event.target.playVideo();
            }
          },
        },
      });
      playerRef.current = player;
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        createPlayer();
      };

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      if (playerRef.current?.destroy) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore teardown errors
        }
      }
      playerRef.current = null;
    };
  }, []);

  const initAudio = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
    }
    musicRequestedRef.current = true;
    const player = window.backgroundMusicPlayer || playerRef.current;
    if (player && typeof player.playVideo === 'function') {
      try {
        player.setVolume(100);
        player.playVideo();
      } catch {
        // Ignore autoplay restrictions if not ready yet
      }
    }
  }, []);

  const playClockTick = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    [0, 0.055].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(i === 0 ? 1450 : 1050, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.055, now + offset + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.05);
    });
  }, []);

  const playFeedbackSound = useCallback((isCorrect: boolean) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = isCorrect ? [660, 880] : [220, 165];
    notes.forEach((frequency, i) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = isCorrect ? 'sine' : 'triangle';
      oscillator.frequency.setValueAtTime(frequency, now + i * 0.14);
      gain.gain.setValueAtTime(0.0001, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.14 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.22);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(now + i * 0.14);
      oscillator.stop(now + i * 0.14 + 0.24);
    });
  }, []);

  // Countdown timer active during unanswered question screen
  useEffect(() => {
    if (screen !== 'question' || answered) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, answered]);

  useEffect(() => {
    if (screen !== 'question' || answered || timeLeft === QUESTION_DURATION) return;
    playClockTick();
    if (timeLeft <= 0) {
      setTimedOut(true);
      playFeedbackSound(false);
    }
  }, [screen, answered, timeLeft, playClockTick, playFeedbackSound]);

  const startQuiz = () => {
    initAudio();
    setCurrent(0);
    setScore(0);
    setSelectedIndex(null);
    setTimedOut(false);
    setTimeLeft(QUESTION_DURATION);
    setScreen('question');
  };

  const handleChooseAnswer = (index: number) => {
    if (answered) return;
    setSelectedIndex(index);
    const isCorrect = index === item.correct;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    playFeedbackSound(isCorrect);
  };

  const handleNext = () => {
    if (current + 1 < QUESTIONS.length) {
      setCurrent((prev) => prev + 1);
      setSelectedIndex(null);
      setTimedOut(false);
      setTimeLeft(QUESTION_DURATION);
    } else {
      setScreen('result');
    }
  };

  const progressPct =
    screen === 'result' ? 100 : (current / QUESTIONS.length) * 100;

  const percentage = (score / QUESTIONS.length) * 100;
  let resultTitle = 'Es momento de prepararte más';
  let resultMessage =
    'Este resultado es una oportunidad para aprender. Revisa las medidas de prevención, identifica las rutas seguras oficiales y prepara un plan familiar.';
  if (percentage >= 85) {
    resultTitle = '¡Excelente preparación!';
    resultMessage =
      'Reconoces medidas importantes para prevenir riesgos y actuar ante un huaico. Comparte lo aprendido y mantén actualizado tu plan familiar.';
  } else if (percentage >= 60) {
    resultTitle = '¡Vas por buen camino!';
    resultMessage =
      'Tienes conocimientos importantes, pero todavía puedes reforzar algunos aspectos. Repasa las recomendaciones y conversa con tu familia sobre cómo evacuar.';
  }

  const isSelectedCorrect = selectedIndex === item.correct;

  return (
    <div
      data-interactive-stop="true"
      className="relative overflow-hidden rounded-[22px] border border-[#24594d]/30 bg-gradient-to-br from-[#102b26] via-[#173b35] to-[#24594d] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-7"
    >
      {/* Subtle scene photo tint behind the outer shell */}
      <img
        src="/images/quiz-huaico-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#173b35]/65 via-[#173b35]/50 to-[#102b26]/80"
      />

      <div className="relative z-10 mx-auto w-full max-w-[760px]">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.16em] text-[#f7f4ec]/90 drop-shadow-[0_1px_4px_#20170e]">
          Mientras llega la ayuda · Prevención y preparación
        </p>

        <div className="overflow-hidden rounded-[22px] bg-[#fffdf8]/[0.97] text-[#20312d] shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
          {/* Quiz Header Banner */}
          <header className="relative flex min-h-[185px] flex-col justify-end overflow-hidden px-6 py-7 text-white sm:min-h-[205px] sm:px-9 sm:py-8">
            <img
              src="/images/quiz-huaico-bg.webp"
              alt="Huaico en Jicamarca"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d2b25]/75 to-[#0d2b25]/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-3 -rotate-[20deg] select-none text-[72px] leading-none text-white/20"
            >
              〰
            </span>

            <div className="relative z-10">
              <h3 className="font-sans text-[29px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[41px]">
                ¿Estás preparado?
              </h3>
              <p className="mt-2.5 max-w-[540px] text-sm leading-relaxed text-[#f1f1e9] sm:text-base">
                Comprueba cuánto sabes sobre los huaicos y cómo actuar para protegerte.
              </p>
            </div>
          </header>

          {/* Intro Screen */}
          {screen === 'intro' && (
            <section className="relative overflow-hidden px-5 py-7 text-center sm:px-9 sm:py-9">
              <img
                src="/images/quiz-huaico-bg.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fffdf8]/88 to-[#fffdf8]/94"
              />

              <div className="relative z-10">
                <h4 className="font-sans text-[24px] font-bold leading-tight text-[#173b35] sm:text-[26px]">
                  Tu preparación puede marcar la diferencia
                </h4>
                <p className="mx-auto mt-2.5 mb-5 max-w-[540px] text-sm leading-relaxed text-[#65736e] sm:text-base">
                  Responde las 5 preguntas y descubre qué tan preparado estás para reconocer riesgos y actuar ante un huaico.
                </p>

                <div className="mb-6 flex flex-wrap justify-center gap-2.5">
                  <span className="rounded-full border border-[#dce3dc] bg-[#f7f8f3] px-3 py-1.5 text-[13px] font-medium text-[#65736e]">
                    5 preguntas
                  </span>
                  <span className="rounded-full border border-[#dce3dc] bg-[#f7f8f3] px-3 py-1.5 text-[13px] font-medium text-[#65736e]">
                    Opción múltiple
                  </span>
                  <span className="rounded-full border border-[#dce3dc] bg-[#f7f8f3] px-3 py-1.5 text-[13px] font-medium text-[#65736e]">
                    Resultado al finalizar
                  </span>
                </div>

                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center justify-center rounded-xl bg-[#e3a447] px-6 py-3.5 text-sm font-extrabold text-[#172c27] shadow-[0_5px_0_#bd8434] transition hover:-translate-y-px hover:brightness-105 active:translate-y-0.5 active:shadow-[0_3px_0_#bd8434] sm:text-base"
                >
                  Comenzar cuestionario
                </button>
              </div>
            </section>
          )}

          {/* Question Screen */}
          {screen === 'question' && (
            <section
              aria-live="polite"
              className="relative overflow-hidden px-5 py-7 sm:px-9 sm:py-9"
            >
              <img
                src="/images/quiz-huaico-bg.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fffdf8]/78 to-[#fffdf8]/86"
              />

              <div className="relative z-10">
                <div className="mb-3 flex items-center justify-between gap-3 text-[13px] font-medium text-[#65736e]">
                  <span>
                    Pregunta {current + 1} de {QUESTIONS.length}
                  </span>
                  <span>Aciertos: {score}</span>
                </div>

                <div className="mb-6 h-2 overflow-hidden rounded-full bg-[#e8ece6]">
                  <motion.div
                    className="h-full rounded-full bg-[#24594d]"
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  />
                </div>

                <div className="-mt-2 mb-4 flex items-center justify-between text-[13px] text-[#65736e]">
                  <span>Tiempo restante</span>
                  <strong
                    className={`min-w-[28px] text-center font-extrabold tabular-nums ${
                      timeLeft <= 5 ? 'text-[#b84d40]' : 'text-[#173b35]'
                    }`}
                  >
                    {timeLeft}
                  </strong>
                  <div className="ml-3 h-[7px] flex-1 overflow-hidden rounded-full bg-[#e8ece6]">
                    <motion.div
                      className={`h-full rounded-full transition-colors duration-200 ${
                        timeLeft <= 5 ? 'bg-[#d56c5c]' : 'bg-[#6aab7d]'
                      }`}
                      initial={false}
                      animate={{ width: `${(timeLeft / QUESTION_DURATION) * 100}%` }}
                      transition={{ duration: 0.9, ease: 'linear' }}
                    />
                  </div>
                </div>

                <p className="mb-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9a6b2d]">
                  Pregunta {current + 1}
                </p>

                <h4 className="mb-5 font-sans text-xl font-bold leading-[1.3] text-[#173b35] sm:text-[26px]">
                  {item.q}
                </h4>

                <div className="grid gap-2.5">
                  {item.options.map((option, index) => {
                    const isRightOption = index === item.correct;
                    const isChosen = index === selectedIndex;

                    let cardStateClass =
                      'border-[#dce3dc] bg-white/95 hover:border-[#24594d] hover:bg-[#f7faf6]';
                    if (answered) {
                      if (isRightOption) {
                        cardStateClass = 'border-[#6aab7d] bg-[#dff2e5]';
                      } else if (isChosen) {
                        cardStateClass = 'border-[#d58b7e] bg-[#fbe4df]';
                      } else {
                        cardStateClass = 'border-[#dce3dc] bg-white/95';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={answered}
                        onClick={() => handleChooseAnswer(index)}
                        className={`flex w-full items-start gap-3 rounded-[13px] border-[1.5px] px-4 py-3.5 text-left text-sm leading-[1.45] text-[#20312d] transition sm:text-[15px] ${cardStateClass}`}
                      >
                        <span className="grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full bg-[#edf1eb] text-xs font-extrabold text-[#173b35]">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    role="status"
                    className={`mt-4 rounded-xl p-4 text-sm leading-relaxed ${
                      isSelectedCorrect
                        ? 'bg-[#dff2e5] text-[#245b36]'
                        : 'bg-[#fbe4df] text-[#783c32]'
                    }`}
                  >
                    {isSelectedCorrect && <RewardIllustration index={current} />}
                    <p>
                      {timedOut
                        ? `¡Sigue adelante! Se acabó el tiempo, pero puedes aprender de esta respuesta. ${item.explanation}`
                        : isSelectedCorrect
                          ? `¡Correcto! ${item.explanation}`
                          : `¡Sigue aprendiendo! Cada intento cuenta. ${item.explanation}`}
                    </p>
                  </div>
                )}

                {answered && (
                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center justify-center rounded-xl bg-[#e3a447] px-6 py-3 text-sm font-extrabold text-[#172c27] shadow-[0_5px_0_#bd8434] transition hover:-translate-y-px hover:brightness-105 active:translate-y-0.5 active:shadow-[0_3px_0_#bd8434]"
                    >
                      {current === QUESTIONS.length - 1
                        ? 'Ver resultado'
                        : 'Siguiente pregunta'}
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Result Screen */}
          {screen === 'result' && (
            <section className="relative overflow-hidden px-5 py-8 text-center sm:px-9 sm:py-10">
              <img
                src="/images/quiz-huaico-bg.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fffdf8]/88 to-[#fffdf8]/94"
              />

              <div className="relative z-10">
                <div className="mx-auto mb-5 grid h-[116px] w-[116px] place-items-center rounded-full border-[7px] border-[#cbd9cc] bg-[#e8efe7] text-[31px] font-extrabold text-[#173b35]">
                  {score}/{QUESTIONS.length}
                </div>

                <h4 className="mb-2.5 font-sans text-[26px] font-bold text-[#173b35] sm:text-[28px]">
                  {resultTitle}
                </h4>

                <p className="mx-auto mb-5 max-w-[540px] text-sm leading-relaxed text-[#65736e] sm:text-base">
                  {resultMessage}
                </p>

                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center justify-center rounded-xl bg-[#e3a447] px-6 py-3.5 text-sm font-extrabold text-[#172c27] shadow-[0_5px_0_#bd8434] transition hover:-translate-y-px hover:brightness-105 active:translate-y-0.5 active:shadow-[0_3px_0_#bd8434] sm:text-base"
                >
                  Volver a intentarlo
                </button>

                <p className="mt-4 text-[13px] text-[#65736e]">
                  Recuerda: ante una emergencia, sigue las indicaciones de las autoridades y dirígete a las zonas seguras señalizadas.
                </p>
              </div>
            </section>
          )}
        </div>

        {/* Quiz Source Footer */}
        <footer className="mt-3.5 text-center text-[11px] leading-relaxed text-white/80 drop-shadow-[0_1px_4px_#20170e]">
          Material educativo. Verifica siempre las rutas de evacuación y zonas seguras oficiales de tu localidad. Fotografías: Agencia Andina (huaico en Jicamarca, 15/03/2023) y América Noticias (huaico en Jicamarca).{' '}
          <a
            href="https://andina.pe/agencia/noticia-san-juan-lurigancho-huaico-cae-jicamarca-activacion-quebrada-932871.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            Fuente Andina
          </a>{' '}
          ·{' '}
          <a
            href="https://www.americatv.com.pe/noticias/actualidad/san-juan-lurigancho-confirman-nuevo-huaico-jicamarca-n263885"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            Fuente América TV
          </a>
          .
        </footer>
      </div>

      {/* Off-screen YouTube background music player */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[260px] bottom-0 h-2 w-2 overflow-hidden opacity-[0.01]"
      >
        <div ref={musicMountRef} />
      </div>
    </div>
  );
};
