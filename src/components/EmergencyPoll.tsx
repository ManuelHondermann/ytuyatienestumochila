import React, { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardCheck } from 'lucide-react';

const STORAGE_KEY = 'jicamarca_poll_v1';

interface PollCounts {
  si: number;
  no: number;
  userVote: 'Sí' | 'No' | null;
}

const DEFAULT_COUNTS: PollCounts = {
  si: 18,
  no: 42,
  userVote: null,
};

export const EmergencyPoll: React.FC = () => {
  const [poll, setPoll] = useState<PollCounts>(DEFAULT_COUNTS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PollCounts;
        if (typeof parsed.si === 'number' && typeof parsed.no === 'number') {
          setPoll(parsed);
        }
      }
    } catch {
      // Ignore storage errors in sandboxed iframes
    }
  }, []);

  const handleVote = (choice: 'Sí' | 'No') => {
    setPoll((prev) => {
      let si = prev.si;
      let no = prev.no;

      if (prev.userVote === 'Sí') si = Math.max(0, si - 1);
      if (prev.userVote === 'No') no = Math.max(0, no - 1);

      if (choice === 'Sí') si += 1;
      if (choice === 'No') no += 1;

      const next: PollCounts = { si, no, userVote: choice };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const total = Math.max(1, poll.si + poll.no);
  const siPct = Math.round((poll.si / total) * 100);
  const noPct = 100 - siPct;

  return (
    <div className="editorial-card rounded-xl p-6 shadow-xs">
      <div className="mb-3 flex items-center gap-2 text-[#8B6247] dark:text-[#F2B705]">
        <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
        <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest">
          Sondeo ciudadano · Preparación familiar
        </span>
      </div>

      <h3 className="mb-4 text-2xl font-bold leading-snug">
        Ante el fenómeno El Niño, ¿usted tiene su mochila de emergencia?
      </h3>

      <div className="flex flex-wrap gap-3">
        {(['Sí', 'No'] as const).map((option) => {
          const isSelected = poll.userVote === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleVote(option)}
              aria-pressed={isSelected}
              className={`hover-zoom-card inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-base font-bold ${
                isSelected
                  ? 'bg-[#D97724] text-white ring-2 ring-[#F2B705] ring-offset-2 ring-offset-[var(--surface-card)]'
                  : 'bg-[#F2B705] text-[#25211c] hover:bg-[#e0a904]'
              }`}
            >
              {isSelected && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-3 border-t border-[var(--border-hairline)] pt-4" aria-live="polite">
        <p className="text-sm text-[var(--ink-secondary)]">
          {poll.userVote ? (
            <>
              Tu respuesta registrada: <strong className="text-[var(--ink-primary)]">{poll.userVote}</strong> · Participación local acumulada ({total} respuestas).
            </>
          ) : (
            <>Selecciona una opción para registrar tu preparación y ver el contraste comunitario ({total} respuestas locales).</>
          )}
        </p>

        <div className="space-y-2.5">
          <div>
            <div className="mb-1 flex justify-between text-sm font-semibold">
              <span>Sí tiene mochila</span>
              <span className="font-mono-tabular">
                {siPct}% ({poll.si})
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-sm bg-[var(--surface-muted)]">
              <div
                className="h-full bg-[#F2B705] transition-all duration-300"
                style={{ width: `${siPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-sm font-semibold">
              <span>Aún no la arma</span>
              <span className="font-mono-tabular">
                {noPct}% ({poll.no})
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-sm bg-[var(--surface-muted)]">
              <div
                className="h-full bg-[#D97724] transition-all duration-300"
                style={{ width: `${noPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
