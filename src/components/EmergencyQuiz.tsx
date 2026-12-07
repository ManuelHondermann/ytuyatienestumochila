import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Cuando escuchas el estruendo o ves bajar agua turbia por la quebrada, ¿hacia dónde debes evacuar?',
    options: [
      'Cruzar rápido la quebrada hacia la otra calle',
      'Subir hacia las partes altas y laderas seguras fuera del cauce',
      'Esperar dentro de la vivienda hasta que baje el nivel del agua',
    ],
    correctIndex: 1,
    explanation:
      'Nunca cruces el eje de una quebrada activa. La fuerza del lodo y piedras bloquea pasos en segundos; siempre sube hacia zonas elevadas.',
  },
  {
    id: 'q2',
    question: '¿Para cuántas horas clave está pensada la mochila de emergencia familiar?',
    options: [
      'Para las primeras 24 horas críticas de evacuación',
      'Solo para 3 horas mientras pasa la lluvia',
      'Para almacenar muebles y electrodomésticos',
    ],
    correctIndex: 0,
    explanation:
      'La mochila cubre las primeras 24 horas durante la evacuación, mientras que la caja de reserva sostiene a la familia del segundo al cuarto día.',
  },
  {
    id: 'q3',
    question: '¿Qué calzado recomiendan los brigadistas y vecinos al evacuar por laderas con barro y piedras?',
    options: [
      'Sandalias ligeras para correr más rápido',
      'Zapatillas o botas cerradas con buena suela',
      'Caminar descalzo para no resbalar',
    ],
    correctIndex: 1,
    explanation:
      'Las sandalias se rompen o resbalan en el lodo y exponen los pies a vidrios, piedras y clavos arrastrados por el huaico.',
  },
  {
    id: 'q4',
    question: '¿Por qué es indispensable incluir una radio portátil AM/FM y pilas en la mochila?',
    options: [
      'Para escuchar música durante el traslado',
      'Porque permite recibir alertas oficiales cuando colapsan la luz y las redes móviles',
      'Solo sirve como peso adicional de equilibrio',
    ],
    correctIndex: 1,
    explanation:
      'Durante huaicos intensos suelen cortarse la energía eléctrica y la señal celular; la radio AM/FM mantiene conectada a la familia.',
  },
  {
    id: 'q5',
    question: 'Según el balance de marzo de 2023 en Jicamarca (Anexo 22), ¿qué impacto dejó la emergencia?',
    options: [
      '50 viviendas sin luz por una hora',
      'Alrededor de 500 viviendas afectadas y más de 3 500 personas damnificadas',
      'Solo afectó vías principales sin daño a viviendas',
    ],
    correctIndex: 1,
    explanation:
      'El huaico del 15 de marzo de 2023 afectó cerca de 500 viviendas y dejó a más de 3 500 personas damnificadas en el sector El Valle.',
  },
];

export const EmergencyQuiz: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = typeof chosenOption === 'number';

  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setFinished(false);
  };

  return (
    <div
      data-interactive-stop="true"
      className="editorial-card rounded-xl p-6 sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div className="flex items-center gap-2 text-[#8B6247] dark:text-[#F2B705]">
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest">
            Quiz interactivo · Preparación ante huaicos
          </span>
        </div>
        {!finished && (
          <span className="font-mono-tabular rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-bold text-[var(--ink-primary)]">
            Pregunta {currentIndex + 1} / {QUIZ_QUESTIONS.length}
          </span>
        )}
      </div>

      {!finished ? (
        <div className="space-y-5">
          <h3 className="text-xl font-bold leading-snug sm:text-2xl">
            {currentQuestion.question}
          </h3>

          <div className="grid grid-cols-1 gap-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = chosenOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let btnStyle =
                'border-[var(--border-hairline)] bg-[var(--surface-muted)]/70 text-[var(--ink-primary)] hover:border-[#D97724] hover:bg-[#F2B705]/20';
              if (hasAnsweredCurrent) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-600 bg-emerald-600/15 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100';
                } else if (isSelected) {
                  btnStyle =
                    'border-[#A92F27] bg-[#A92F27]/15 text-[#7f1d1d] dark:border-red-400 dark:bg-red-500/20 dark:text-red-100';
                } else {
                  btnStyle =
                    'border-[var(--border-hairline)] bg-[var(--surface-muted)]/40 opacity-65 text-[var(--ink-secondary)]';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasAnsweredCurrent}
                  className={`hover-zoom-card flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm font-semibold transition sm:text-base ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {hasAnsweredCurrent && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-[#A92F27] dark:text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnsweredCurrent && (
            <div className="space-y-3 rounded-lg border border-[#D97724]/40 bg-[#fef3c7]/75 p-4 dark:border-[#786024] dark:bg-[#3b321d]/80">
              <p className="text-sm leading-relaxed text-[#25211c] dark:text-[#fbf4e4]">
                <strong>
                  {chosenOption === currentQuestion.correctIndex
                    ? '¡Correcto! '
                    : 'Dato clave: '}
                </strong>
                {currentQuestion.explanation}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904]"
                >
                  <span>
                    {currentIndex < QUIZ_QUESTIONS.length - 1
                      ? 'Siguiente pregunta'
                      : 'Ver resultado del quiz'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4 py-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2B705] text-[#25211c] shadow-sm">
            <Award className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-black">
            Obtuviste {score} de {QUIZ_QUESTIONS.length} respuestas correctas
          </h3>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {score >= 4
              ? '¡Excelente nivel de prevención! Conoces los pasos críticos para evacuar hacia zonas altas y sostener a tu familia tras un huaico.'
              : 'Buen inicio. Continúa explorando los testimonios, la mochila de emergencia y las rutas seguras de Jicamarca para reforzar cada medida.'}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-md bg-[#25211c] px-5 py-2.5 text-sm font-bold text-[#F2B705] transition hover:opacity-90 dark:bg-[#F2B705] dark:text-[#25211c]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Volver a intentar el quiz</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
