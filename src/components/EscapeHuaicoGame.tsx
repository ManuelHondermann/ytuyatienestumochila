import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Backpack,
  CheckCircle2,
  Clock,
  Footprints,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import { GAME_ITEMS, GamePackItem, MEDIA_ASSETS } from '../data/webdocData';

type GamePhase = 'TITLE_MENU' | 'PHASE_1_PACK' | 'TRANSITION' | 'PHASE_2_EVACUATE' | 'SUMMARY';

interface Obstacle {
  id: number;
  x: number;
  lane: number; // 0 = top lane, 1 = mid lane, 2 = bottom lane
  kind: 'rock' | 'brick' | 'branch' | 'puddle';
  width: number;
  height: number;
}

const MAX_BACKPACK_SLOTS = 8;
const PHASE_1_SECONDS = 60;
const GOAL_DISTANCE = 2200;

function playTone(
  muted: boolean,
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08
) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // Audio playback blocked or unavailable
  }
}

function playAlarmSound(muted: boolean) {
  if (muted) return;
  playTone(false, 680, 0.22, 'sawtooth', 0.09);
  setTimeout(() => playTone(false, 510, 0.28, 'sawtooth', 0.09), 240);
  setTimeout(() => playTone(false, 680, 0.25, 'sawtooth', 0.09), 520);
}

export const EscapeHuaicoGame: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [muted, setMuted] = useState(false);

  // Phase 1 state
  const [timeLeft, setTimeLeft] = useState(PHASE_1_SECONDS);
  const [packedIds, setPackedIds] = useState<string[]>([]);
  const [lastFeedback, setLastFeedback] = useState<{ text: string; good: boolean } | null>(
    null
  );
  const [dragOverBag, setDragOverBag] = useState(false);

  // Phase 2 summary metrics
  const [evacTime, setEvacTime] = useState(0);
  const [evacWon, setEvacWon] = useState(false);
  const [hudProgress, setHudProgress] = useState(0);
  const [hudLives, setHudLives] = useState(3);
  const [hudStamina, setHudStamina] = useState(100);
  const [hudHuaicoDist, setHudHuaicoDist] = useState(260);

  // Shuffled items for replayability
  const [patioItems, setPatioItems] = useState<GamePackItem[]>(GAME_ITEMS);

  // Refs for Canvas Phase 2 loop
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const touchInputRef = useRef({
    left: false,
    right: false,
    up: false,
    down: false,
    sprint: false,
    jumpQueued: false,
  });

  const packedItems = useMemo(
    () => patioItems.filter((item) => packedIds.includes(item.id)),
    [patioItems, packedIds]
  );

  const backpackScore = useMemo(
    () => packedItems.reduce((sum, item) => sum + item.points, 0),
    [packedItems]
  );

  const missedEssentialItems = useMemo(
    () => GAME_ITEMS.filter((item) => item.essential && !packedIds.includes(item.id)),
    [packedIds]
  );

  const startGame = useCallback(() => {
    const shuffled = [...GAME_ITEMS].sort(() => Math.random() - 0.5);
    setPatioItems(shuffled);
    setPackedIds([]);
    setTimeLeft(PHASE_1_SECONDS);
    setLastFeedback(null);
    setEvacTime(0);
    setEvacWon(false);
    setHudProgress(0);
    setHudLives(3);
    setHudStamina(100);
    setHudHuaicoDist(260);
    setPhase('PHASE_1_PACK');
    playTone(muted, 520, 0.14, 'triangle', 0.08);
  }, [muted]);

  const toggleItemInBackpack = useCallback(
    (item: GamePackItem) => {
      setPackedIds((prev) => {
        if (prev.includes(item.id)) {
          playTone(muted, 340, 0.1, 'sine', 0.05);
          setLastFeedback({ text: `Retiraste: ${item.shortName}`, good: true });
          return prev.filter((id) => id !== item.id);
        }
        if (prev.length >= MAX_BACKPACK_SLOTS) {
          playTone(muted, 210, 0.16, 'square', 0.06);
          setLastFeedback({
            text: `Capacidad máxima (${MAX_BACKPACK_SLOTS} objetos). Retira uno para hacer espacio.`,
            good: false,
          });
          return prev;
        }
        if (item.essential) {
          playTone(muted, 660, 0.12, 'triangle', 0.08);
          setLastFeedback({
            text: `+${item.points} pts · ${item.shortName}: ${item.tip}`,
            good: true,
          });
        } else {
          playTone(muted, 180, 0.18, 'sawtooth', 0.07);
          setLastFeedback({
            text: `${item.points} pts · Distractor (${item.shortName}): ${item.tip}`,
            good: false,
          });
        }
        return [...prev, item.id];
      });
    },
    [muted]
  );

  // Phase 1 countdown
  useEffect(() => {
    if (phase !== 'PHASE_1_PACK') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          playAlarmSound(muted);
          setPhase('TRANSITION');
          return 0;
        }
        if (prev <= 11) {
          playTone(muted, 880, 0.06, 'sine', 0.04);
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, muted]);

  // Narrative transition -> auto-enter Phase 2
  useEffect(() => {
    if (phase !== 'TRANSITION') return;
    const timeout = window.setTimeout(() => {
      setPhase('PHASE_2_EVACUATE');
    }, 2600);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  // Keyboard bindings for Phase 2
  useEffect(() => {
    if (phase !== 'PHASE_2_EVACUATE') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      if (
        [
          'ArrowUp',
          'ArrowDown',
          'ArrowLeft',
          'ArrowRight',
          'Space',
          'KeyW',
          'KeyA',
          'KeyS',
          'KeyD',
          'ShiftLeft',
          'ShiftRight',
        ].includes(code)
      ) {
        e.preventDefault();
      }
      keysRef.current[code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      keysRef.current = {};
    };
  }, [phase]);

  // Phase 2 Canvas Loop
  useEffect(() => {
    if (phase !== 'PHASE_2_EVACUATE') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTs = performance.now();
    const startTs = lastTs;

    // Lanes Y coordinates on 760x380 canvas
    const lanesY = [235, 282, 330];

    let worldDist = 0; // player uphill progress (0 -> GOAL_DISTANCE)
    let huaicoFrontDist = -240; // chasing mud wave distance behind
    let playerLane = 1; // 0, 1, 2
    let playerYOffset = 0; // jump height
    let playerVy = 0;
    let laneCooldown = 0;
    let invulnTimer = 0;
    let lives = 3;
    let stamina = 100;
    let playerScreenX = 240;
    let wavePhase = 0;

    // Generate deterministic obstacle course along uphill street
    const obstacles: Obstacle[] = [];
    const kinds: Obstacle['kind'][] = ['rock', 'brick', 'branch', 'puddle'];
    for (let d = 420; d < GOAL_DISTANCE - 140; d += 145) {
      const lane = Math.floor(Math.random() * 3);
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      obstacles.push({
        id: d,
        x: d + Math.random() * 50,
        lane,
        kind,
        width: kind === 'puddle' ? 42 : 30,
        height: kind === 'puddle' ? 14 : 28,
      });
    }

    const dustParticles = Array.from({ length: 28 }, () => ({
      x: Math.random() * 760,
      y: 80 + Math.random() * 270,
      r: 1.5 + Math.random() * 2.5,
      vx: 30 + Math.random() * 55,
    }));

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      wavePhase += dt * 6.5;

      const keys = keysRef.current;
      const touch = touchInputRef.current;

      const moveRight = keys.KeyD || keys.ArrowRight || touch.right;
      const moveLeft = keys.KeyA || keys.ArrowLeft || touch.left;
      const moveUp = keys.KeyW || keys.ArrowUp || touch.up;
      const moveDown = keys.KeyS || keys.ArrowDown || touch.down;
      const wantSprint = keys.ShiftLeft || keys.ShiftRight || touch.sprint;
      const wantJump = keys.Space || touch.jumpQueued;

      if (touch.jumpQueued) touch.jumpQueued = false;

      if (laneCooldown > 0) laneCooldown -= dt;
      if (invulnTimer > 0) invulnTimer -= dt;

      if (moveUp && laneCooldown <= 0 && playerLane > 0) {
        playerLane -= 1;
        laneCooldown = 0.22;
      } else if (moveDown && laneCooldown <= 0 && playerLane < 2) {
        playerLane += 1;
        laneCooldown = 0.22;
      }

      if (wantJump && playerYOffset === 0) {
        playerVy = 430;
        playTone(muted, 420, 0.09, 'sine', 0.05);
      }

      if (playerYOffset > 0 || playerVy !== 0) {
        playerYOffset += playerVy * dt;
        playerVy -= 1150 * dt;
        if (playerYOffset <= 0) {
          playerYOffset = 0;
          playerVy = 0;
        }
      }

      // Movement & Stamina
      const sprinting = wantSprint && stamina > 8;
      if (sprinting && (moveRight || moveLeft)) {
        stamina = Math.max(0, stamina - 28 * dt);
      } else {
        stamina = Math.min(100, stamina + 16 * dt);
      }

      const baseSpeed = sprinting ? 235 : 158;
      let speedX = 0;
      if (moveRight) speedX = baseSpeed;
      else if (moveLeft) speedX = -baseSpeed * 0.65;
      else speedX = 72; // automatic uphill jog momentum so player keeps moving forward

      worldDist = Math.max(0, worldDist + speedX * dt);

      // Huaico surge accelerates gently over time
      const huaicoSpeed = 128 + (worldDist / GOAL_DISTANCE) * 42;
      huaicoFrontDist += huaicoSpeed * dt;

      // Update player screen X gently
      const gap = worldDist - huaicoFrontDist;
      playerScreenX = Math.max(150, Math.min(340, 175 + (gap - 120) * 0.35));

      // Check obstacle collisions
      for (const obs of obstacles) {
        if (obs.lane === playerLane) {
          const distDiff = Math.abs(obs.x - worldDist);
          if (distDiff < 24 && playerYOffset < 18 && invulnTimer <= 0) {
            lives -= 1;
            invulnTimer = 1.05;
            worldDist = Math.max(0, worldDist - 35);
            playTone(muted, 150, 0.22, 'sawtooth', 0.09);
            break;
          }
        }
      }

      // Update HUD state periodically
      setHudProgress(Math.min(100, Math.round((worldDist / GOAL_DISTANCE) * 100)));
      setHudLives(lives);
      setHudStamina(Math.round(stamina));
      setHudHuaicoDist(Math.max(0, Math.round(worldDist - huaicoFrontDist)));

      // Victory / Defeat checks
      if (worldDist >= GOAL_DISTANCE) {
        setEvacTime(Number(((now - startTs) / 1000).toFixed(1)));
        setEvacWon(true);
        playTone(muted, 587, 0.14, 'triangle', 0.08);
        setTimeout(() => playTone(muted, 880, 0.22, 'triangle', 0.08), 140);
        setPhase('SUMMARY');
        return;
      }

      if (lives <= 0 || huaicoFrontDist >= worldDist - 12) {
        setEvacTime(Number(((now - startTs) / 1000).toFixed(1)));
        setEvacWon(false);
        playTone(muted, 130, 0.35, 'sawtooth', 0.1);
        setPhase('SUMMARY');
        return;
      }

      // ===== RENDER SCENE =====
      const W = canvas.width;
      const H = canvas.height;
      const dangerRatio = Math.max(0, Math.min(1, 1 - gap / 260));
      const shakeX = dangerRatio > 0.45 ? (Math.random() - 0.5) * 5 * dangerRatio : 0;
      const shakeY = dangerRatio > 0.45 ? (Math.random() - 0.5) * 4 * dangerRatio : 0;

      ctx.save();
      ctx.translate(shakeX, shakeY);

      // Sky gradient (dusty alert amber-brown)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 195);
      skyGrad.addColorStop(0, '#4E3B2E');
      skyGrad.addColorStop(0.65, '#9F7754');
      skyGrad.addColorStop(1, '#C9B99B');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(-10, -10, W + 20, H + 20);

      // Far parallax arid Jicamarca hills
      ctx.fillStyle = '#8B6247';
      ctx.beginPath();
      ctx.moveTo(0, 185);
      for (let x = 0; x <= W; x += 60) {
        const hillY = 105 + Math.sin((x + worldDist * 0.12) * 0.015) * 32;
        ctx.lineTo(x, hillY);
      }
      ctx.lineTo(W, 200);
      ctx.closePath();
      ctx.fill();

      // Hillside houses & pircas in background
      for (let i = 0; i < 8; i++) {
        const hx = ((i * 155 - worldDist * 0.35) % (W + 160) + (W + 160)) % (W + 160) - 80;
        const hy = 152 + (i % 2) * 10;
        ctx.fillStyle = '#6E5A49';
        ctx.fillRect(hx, hy, 44, 30);
        ctx.fillStyle = '#A92F27';
        ctx.fillRect(hx - 3, hy - 5, 50, 6);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(hx + 8, hy + 8, 9, 9);
      }

      // Uphill evacuation street (3 lanes)
      ctx.fillStyle = '#56534D';
      ctx.fillRect(0, 205, W, 175);

      // Street lane lines
      ctx.strokeStyle = 'rgba(201, 185, 155, 0.4)';
      ctx.setLineDash([18, 16]);
      ctx.lineWidth = 2;
      [258, 306].forEach((ly) => {
        ctx.beginPath();
        for (let x = -(worldDist % 34); x < W; x += 34) {
          ctx.moveTo(x, ly);
          ctx.lineTo(x + 18, ly);
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Safe zone banner when close to goal
      const goalScreenX = playerScreenX + (GOAL_DISTANCE - worldDist);
      if (goalScreenX < W + 120) {
        ctx.fillStyle = '#15803D';
        ctx.fillRect(goalScreenX, 175, 14, 185);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(goalScreenX - 45, 152, 118, 28);
        ctx.fillStyle = '#1C1917';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('ZONA SEGURA', goalScreenX - 31, 170);
      }

      // Draw Obstacles
      for (const obs of obstacles) {
        const sx = playerScreenX + (obs.x - worldDist);
        if (sx < -60 || sx > W + 60) continue;
        const sy = lanesY[obs.lane];

        if (obs.kind === 'rock') {
          ctx.fillStyle = '#78685A';
          ctx.beginPath();
          ctx.arc(sx, sy - 6, 15, Math.PI, 0);
          ctx.lineTo(sx + 15, sy + 6);
          ctx.lineTo(sx - 15, sy + 6);
          ctx.closePath();
          ctx.fill();
        } else if (obs.kind === 'brick') {
          ctx.fillStyle = '#A92F27';
          ctx.fillRect(sx - 14, sy - 12, 28, 16);
          ctx.fillStyle = '#D97724';
          ctx.fillRect(sx - 10, sy - 20, 18, 10);
        } else if (obs.kind === 'branch') {
          ctx.strokeStyle = '#5C3B24';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(sx - 18, sy + 4);
          ctx.lineTo(sx + 16, sy - 10);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#8B6247';
          ctx.beginPath();
          ctx.ellipse(sx, sy + 4, 22, 8, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Player (Brigada runner with packed backpack)
      const py = lanesY[playerLane] - playerYOffset;
      const blink = invulnTimer > 0 && Math.floor(invulnTimer * 12) % 2 === 0;
      if (!blink) {
        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.beginPath();
        ctx.ellipse(playerScreenX, lanesY[playerLane] + 10, 15, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Backpack on back
        ctx.fillStyle = '#D97724';
        ctx.fillRect(playerScreenX - 18, py - 34, 11, 22);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(playerScreenX - 17, py - 26, 9, 4);

        // Legs
        const stride = Math.sin(worldDist * 0.11) * 6;
        ctx.strokeStyle = '#1E2530';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(playerScreenX - 3, py - 12);
        ctx.lineTo(playerScreenX - 4 + stride, py + 7);
        ctx.moveTo(playerScreenX + 3, py - 12);
        ctx.lineTo(playerScreenX + 4 - stride, py + 7);
        ctx.stroke();

        // Body (Yellow shirt + navy vest)
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(playerScreenX - 8, py - 34, 16, 22);
        ctx.fillStyle = '#232B35';
        ctx.fillRect(playerScreenX - 7, py - 32, 14, 18);
        ctx.fillStyle = '#C9D0D8';
        ctx.fillRect(playerScreenX - 7, py - 20, 14, 3);

        // Head & cap
        ctx.fillStyle = '#D9A077';
        ctx.beginPath();
        ctx.arc(playerScreenX, py - 42, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1F2732';
        ctx.fillRect(playerScreenX - 9, py - 51, 20, 7);
      }

      // Draw Dynamic Multi-layer Huaico Mud Surge on the left
      const huaicoEdgeX = Math.max(0, playerScreenX - gap);
      if (huaicoEdgeX > 0) {
        ctx.fillStyle = '#6E4C34';
        ctx.beginPath();
        ctx.moveTo(-15, 195);
        for (let y = 195; y <= H + 15; y += 20) {
          const crest = huaicoEdgeX + Math.sin(wavePhase + y * 0.06) * 14;
          ctx.lineTo(crest, y);
        }
        ctx.lineTo(-15, H + 15);
        ctx.closePath();
        ctx.fill();

        // Swirling foam & rolling stones in mud
        ctx.fillStyle = '#B78B62';
        for (let i = 0; i < 6; i++) {
          const ry = 215 + i * 26;
          const rx = huaicoEdgeX - 18 + Math.cos(wavePhase + i) * 12;
          if (rx > 0) {
            ctx.beginPath();
            ctx.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Dust particles
      ctx.fillStyle = 'rgba(246, 240, 228, 0.35)';
      dustParticles.forEach((p) => {
        p.x = (p.x + p.vx * dt) % W;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [phase, muted]);

  return (
    <div className="editorial-card overflow-hidden rounded-2xl shadow-sm">
      {/* Top Game Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[#25211c] px-5 py-3.5 text-[#fbf4e4]">
        <div className="flex items-center gap-3">
          <Backpack className="h-5 w-5 text-[#F2B705]" aria-hidden="true" />
          <div>
            <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
              Simulador 2D · 2 fases
            </span>
            <h3 className="text-lg font-bold leading-none">Prepara tu mochila</h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
            aria-label={muted ? 'Activar sonido del juego' : 'Silenciar sonido del juego'}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{muted ? 'Sin audio' : 'Audio activo'}</span>
          </button>

          {phase !== 'TITLE_MENU' && (
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F2B705] px-3 py-1.5 text-xs font-bold text-[#25211c] transition hover:bg-[#e0a904]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reiniciar</span>
            </button>
          )}
        </div>
      </div>

      {/* TITLE MENU */}
      {phase === 'TITLE_MENU' && (
        <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-12 md:p-7">
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] p-6 md:col-span-7">
            <img
              src={MEDIA_ASSETS.gameLeftBg}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 dark:opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fffaf0]/92 via-[#fffaf0]/84 to-[#f6f0e4]/78 dark:from-[#26221d]/92 dark:via-[#26221d]/85 dark:to-[#1b1815]/82"
            />
            <div className="relative z-10 space-y-4">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#D97724]">
                Entrenamiento interactivo · Anexo 22, Jicamarca
              </p>
              <h4 className="text-3xl font-bold leading-tight">
                ¿Qué metes en la mochila cuando solo tienes 60 segundos?
              </h4>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                En la <strong>Fase 1</strong> te encuentras en el patio de tu vivienda en Jicamarca.
                Selecciona o arrastra hasta <strong>{MAX_BACKPACK_SLOTS} artículos</strong> esenciales antes de que suene la alerta.
                En la <strong>Fase 2</strong> saldrás a la calle en pendiente para esquivar escombros y subir hacia la <strong>Zona Segura</strong> lejos de la quebrada.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]/90 p-3.5 backdrop-blur-xs">
                  <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#8B6247] dark:text-[#F2B705]">
                    Controles PC
                  </p>
                  <p className="mt-1 text-sm">
                    <strong>W A S D</strong> o Flechas para cambiar de carril · <strong>Mayús</strong> para correr · <strong>Espacio</strong> para saltar.
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]/90 p-3.5 backdrop-blur-xs">
                  <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#8B6247] dark:text-[#F2B705]">
                    Controles Móvil
                  </p>
                  <p className="mt-1 text-sm">
                    Botones táctiles de dirección, salto y carrera integrados debajo del escenario.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={startGame}
                className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-6 py-3 text-base font-bold text-[#25211c] shadow-sm transition hover:bg-[#e0a904]"
              >
                <Play className="h-5 w-5" aria-hidden="true" />
                <span>Comenzar simulación (Fase 1)</span>
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#1e1915] bg-cover bg-center p-6 text-[#fbf4e4] shadow-md md:col-span-5"
            style={{
              backgroundImage: `linear-gradient(160deg, rgba(22, 17, 14, 0.84) 0%, rgba(28, 22, 18, 0.92) 100%), url('${MEDIA_ASSETS.gameRightBg}')`,
            }}
          >
            <div className="relative z-10 space-y-2">
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
                Regla clave de seguridad
              </span>
              <p className="text-lg font-bold leading-snug text-white">
                Evacua siempre hacia zonas altas y nunca cruces el eje de la quebrada.
              </p>
            </div>
            <div className="relative z-10 mt-6 space-y-2 border-t border-white/20 pt-4 text-sm text-[#efe6d6]">
              <p>• 12 artículos esenciales suman puntos clave.</p>
              <p>• 5 objetos distractores restan puntos y ocupan espacio vital.</p>
              <p>• Con cualquier puntuación pasarás a la evacuación.</p>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 1: PACKING BACKPACK IN JICAMARCA PATIO */}
      {phase === 'PHASE_1_PACK' && (
        <div className="space-y-5 p-5 sm:p-6">
          {/* HUD */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-4 sm:grid-cols-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Tiempo restante
              </span>
              <div
                className={`mt-0.5 flex items-center gap-1.5 font-mono-tabular text-2xl font-bold ${
                  timeLeft <= 10 ? 'text-[#A92F27]' : ''
                }`}
              >
                <Clock className="h-5 w-5" aria-hidden="true" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Capacidad mochila
              </span>
              <div className="mt-1 font-mono-tabular text-lg font-bold">
                {packedIds.length} / {MAX_BACKPACK_SLOTS}
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-xs bg-black/15 dark:bg-white/15">
                <div
                  className="h-full bg-[#F2B705] transition-all"
                  style={{ width: `${(packedIds.length / MAX_BACKPACK_SLOTS) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Puntaje actual
              </span>
              <div className="mt-0.5 font-mono-tabular text-2xl font-bold text-[#8B6247] dark:text-[#F2B705]">
                {backpackScore} pts
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  playAlarmSound(muted);
                  setPhase('TRANSITION');
                }}
                className="w-full rounded-md bg-[#D97724] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#c36619] sm:w-auto"
              >
                ¡Listo! Evacuar ahora
              </button>
            </div>
          </div>

          {lastFeedback && (
            <div
              className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${
                lastFeedback.good
                  ? 'border-emerald-600/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                  : 'border-[#A92F27]/40 bg-[#A92F27]/10 text-[#A92F27] dark:text-[#fca5a5]'
              }`}
              aria-live="polite"
            >
              {lastFeedback.text}
            </div>
          )}

          {/* Patio Scene + Drop Zone + Items */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Drop-zone Backpack */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverBag(true);
              }}
              onDragLeave={() => setDragOverBag(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverBag(false);
                const droppedId = e.dataTransfer.getData('text/plain');
                const found = patioItems.find((i) => i.id === droppedId);
                if (found && !packedIds.includes(found.id)) {
                  toggleItemInBackpack(found);
                }
              }}
              className={`relative flex flex-col justify-between rounded-xl border-2 border-dashed p-5 transition lg:col-span-4 ${
                dragOverBag
                  ? 'border-[#F2B705] bg-[#F2B705]/20 scale-[1.01]'
                  : 'border-[#B78B62] bg-gradient-to-b from-[#e8dcc4] to-[#d6c3a1] dark:from-[#3d342a] dark:to-[#2e2720]'
              }`}
            >
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                  Patio de Jicamarca · Mochila abierta
                </p>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Haz clic o arrastra aquí los objetos esenciales antes de que baje el huaico.
                </p>

                {/* Open Backpack SVG */}
                <div className="my-4 flex justify-center">
                  <svg viewBox="0 0 140 130" className="h-32 w-32" aria-hidden="true">
                    <rect x="26" y="28" width="88" height="86" rx="18" fill="#D97724" />
                    <path d="M44 28 C44 10, 96 10, 96 28" fill="none" stroke="#56534D" strokeWidth="8" />
                    <rect x="34" y="40" width="72" height="30" rx="8" fill="#25211c" />
                    <rect x="36" y="76" width="68" height="28" rx="8" fill="#F2B705" />
                    <rect x="52" y="84" width="36" height="5" rx="2" fill="#25211c" />
                  </svg>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider">
                  Dentro de tu mochila ({packedItems.length}):
                </p>
                {packedItems.length === 0 ? (
                  <p className="text-xs italic text-[var(--ink-secondary)]">
                    Aún vacía. Selecciona artículos de la mesa.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {packedItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleItemInBackpack(item)}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          item.essential
                            ? 'bg-[#25211c] text-[#F2B705]'
                            : 'bg-[#A92F27] text-white'
                        }`}
                        title="Clic para retirar de la mochila"
                      >
                        {item.shortName} ×
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Patio Items Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-8">
              {patioItems.map((item) => {
                const isPacked = packedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!isPacked}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
                    onClick={() => toggleItemInBackpack(item)}
                    className={`flex flex-col items-start justify-between rounded-lg border p-3 text-left transition ${
                      isPacked
                        ? 'border-[#F2B705] bg-[#F2B705]/25 ring-1 ring-[#F2B705]'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[#D97724]'
                    }`}
                  >
                    <span className="text-sm font-bold leading-snug">{item.name}</span>
                    <span className="mt-2 font-mono-tabular text-xs font-semibold text-[var(--ink-secondary)]">
                      {isPacked ? 'En mochila (quitar)' : 'Tocar o arrastrar'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* NARRATIVE TRANSITION */}
      {phase === 'TRANSITION' && (
        <div className="flex flex-col items-center justify-center gap-4 bg-[#25211c] px-6 py-16 text-center text-[#fbf4e4]">
          <AlertTriangle className="h-12 w-12 animate-pulse text-[#F2B705]" aria-hidden="true" />
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F2B705]">
            Alerta de quebrada activa
          </p>
          <h4 className="max-w-xl text-3xl font-bold leading-tight">
            ¡Suena la alarma en El Valle! Toma tu mochila y sal hacia la zona alta.
          </h4>
          <p className="max-w-md text-sm text-[#d2c5ae]">
            Empacaste {packedIds.length} artículos ({backpackScore} pts). Prepárate para esquivar escombros...
          </p>
          <button
            type="button"
            onClick={() => setPhase('PHASE_2_EVACUATE')}
            className="mt-2 rounded-md bg-[#F2B705] px-5 py-2 text-sm font-bold text-[#25211c]"
          >
            Correr ahora
          </button>
        </div>
      )}

      {/* PHASE 2: 2D DEPTH-SCROLL EVACUATION */}
      {phase === 'PHASE_2_EVACUATE' && (
        <div className="space-y-4 p-4 sm:p-6">
          {/* Phase 2 HUD */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-3.5 sm:grid-cols-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Camino a Zona Segura
              </span>
              <div className="mt-1 flex items-center gap-2 font-mono-tabular text-lg font-bold">
                <span>{hudProgress}%</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-xs bg-black/15 dark:bg-white/15">
                  <div
                    className="h-full bg-emerald-600 transition-all"
                    style={{ width: `${hudProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Distancia al huaico
              </span>
              <div
                className={`mt-1 font-mono-tabular text-lg font-bold ${
                  hudHuaicoDist < 95 ? 'text-[#A92F27]' : ''
                }`}
              >
                {hudHuaicoDist} m · {hudHuaicoDist < 95 ? 'CRÍTICO' : 'EN MARCHA'}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Energía (Mayús)
              </span>
              <div className="mt-1 flex items-center gap-2 font-mono-tabular text-lg font-bold">
                <Zap className="h-4 w-4 text-[#D97724]" aria-hidden="true" />
                <span>{hudStamina}%</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Resistencia
              </span>
              <div className="mt-1 font-mono-tabular text-lg font-bold">
                {hudLives} / 3 golpes
              </div>
            </div>
          </div>

          {/* 2D Canvas */}
          <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#25211c]">
            <canvas
              ref={canvasRef}
              width={760}
              height={380}
              className="block h-auto w-full touch-none"
            />
          </div>

          {/* Touch & On-Screen Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-3.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onPointerDown={() => (touchInputRef.current.left = true)}
                onPointerUp={() => (touchInputRef.current.left = false)}
                onPointerLeave={() => (touchInputRef.current.left = false)}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--surface-card)] border border-[var(--border-hairline)] active:bg-[#F2B705]"
                aria-label="Mover izquierda"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onPointerDown={() => (touchInputRef.current.up = true)}
                onPointerUp={() => (touchInputRef.current.up = false)}
                onPointerLeave={() => (touchInputRef.current.up = false)}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--surface-card)] border border-[var(--border-hairline)] active:bg-[#F2B705]"
                aria-label="Subir de carril"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
              <button
                type="button"
                onPointerDown={() => (touchInputRef.current.down = true)}
                onPointerUp={() => (touchInputRef.current.down = false)}
                onPointerLeave={() => (touchInputRef.current.down = false)}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--surface-card)] border border-[var(--border-hairline)] active:bg-[#F2B705]"
                aria-label="Bajar de carril"
              >
                <ArrowDown className="h-5 w-5" />
              </button>
              <button
                type="button"
                onPointerDown={() => (touchInputRef.current.right = true)}
                onPointerUp={() => (touchInputRef.current.right = false)}
                onPointerLeave={() => (touchInputRef.current.right = false)}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--surface-card)] border border-[var(--border-hairline)] active:bg-[#F2B705]"
                aria-label="Avanzar derecha"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            <p className="hidden text-xs text-[var(--ink-secondary)] md:block">
              Teclado: <strong>W/A/S/D</strong> o Flechas · <strong>Mayús</strong> correr · <strong>Espacio</strong> saltar obstáculos
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onPointerDown={() => (touchInputRef.current.sprint = true)}
                onPointerUp={() => (touchInputRef.current.sprint = false)}
                onPointerLeave={() => (touchInputRef.current.sprint = false)}
                className="inline-flex h-11 items-center gap-1.5 rounded-md bg-[#D97724] px-4 text-sm font-bold text-white active:opacity-80"
              >
                <Footprints className="h-4 w-4" aria-hidden="true" />
                <span>Correr</span>
              </button>
              <button
                type="button"
                onPointerDown={() => {
                  touchInputRef.current.jumpQueued = true;
                }}
                className="inline-flex h-11 items-center gap-1.5 rounded-md bg-[#F2B705] px-4 text-sm font-bold text-[#25211c] active:opacity-80"
              >
                <span>Saltar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUMMARY DEBRIEF */}
      {phase === 'SUMMARY' && (
        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              {evacWon ? (
                <ShieldCheck className="h-10 w-10 text-emerald-600" aria-hidden="true" />
              ) : (
                <XCircle className="h-10 w-10 text-[#A92F27]" aria-hidden="true" />
              )}
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[var(--ink-secondary)]">
                  Resultado de la simulación
                </p>
                <h4 className="text-2xl font-bold sm:text-3xl">
                  {evacWon
                    ? '¡Alcanzaste la Zona Segura a tiempo!'
                    : 'El lodo y los escombros frenaron la evacuación'}
                </h4>
              </div>
            </div>

            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#25211c] transition hover:bg-[#e0a904]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Volver a jugar</span>
            </button>
          </div>

          {/* Scores grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Puntaje de mochila
              </span>
              <p className="mt-1 font-mono-tabular text-3xl font-bold">{backpackScore} pts</p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Tiempo de evacuación
              </span>
              <p className="mt-1 font-mono-tabular text-3xl font-bold">{evacTime}s</p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Esenciales empacados
              </span>
              <p className="mt-1 font-mono-tabular text-3xl font-bold">
                {packedItems.filter((i) => i.essential).length} / 12
              </p>
            </div>
          </div>

          {/* Forgotten items educational debrief */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] p-4">
              <h5 className="mb-2 flex items-center gap-2 text-base font-bold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Artículos que llevaste ({packedItems.length})</span>
              </h5>
              {packedItems.length === 0 ? (
                <p className="text-sm text-[var(--ink-secondary)]">
                  Evacuaste sin mochila. En una emergencia real, prepara tu mochila con anticipación cerca de la puerta de salida.
                </p>
              ) : (
                <ul className="space-y-1.5 text-sm">
                  {packedItems.map((i) => (
                    <li key={i.id} className="flex justify-between gap-2">
                      <span>{i.name}</span>
                      <span
                        className={`font-mono-tabular font-bold ${
                          i.essential ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#A92F27]'
                        }`}
                      >
                        {i.points > 0 ? `+${i.points}` : i.points}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] p-4">
              <h5 className="mb-2 flex items-center gap-2 text-base font-bold">
                <AlertTriangle className="h-4 w-4 text-[#D97724]" aria-hidden="true" />
                <span>Esenciales olvidados ({missedEssentialItems.length})</span>
              </h5>
              {missedEssentialItems.length === 0 ? (
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                  ¡Excelente criterio! Empacaste todos los artículos críticos posibles.
                </p>
              ) : (
                <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)]">
                  {missedEssentialItems.slice(0, 6).map((i) => (
                    <li key={i.id}>
                      <strong className="text-[var(--ink-primary)]">{i.shortName}:</strong> {i.tip}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
