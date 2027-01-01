'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, X } from './Icons';
import { BRAND_LOGO } from '@/lib/syntrexData';

const AUTO_DISMISS_MS = 8000;
const CELEBRATION_DURATION_MS = 6500;

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  widthRatio: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  swayOffset: number;
  shape: 'ribbon' | 'circle' | 'star';
  life: number;
  maxLife: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  decay: number;
  twinkleOffset: number;
  trail: Array<{ x: number; y: number }>;
}

const SYNTREX_LIGHT_PALETTE = [
  '#d97706', // rich gold
  '#f59e0b', // warm amber gold
  '#fbbf24', // bright gold
  '#052057', // Syntrex Navy
  '#0f3478', // bright Syntrex Navy
  '#e60905', // Syntrex DNA Red
  '#b90a01', // Syntrex Crimson
  '#0d9488', // festive teal
  '#eab308', // bright yellow gold
];

const SYNTREX_DARK_PALETTE = [
  '#fef104', // Syntrex Solar Yellow
  '#fde68a', // champagne gold
  '#fbbf24', // bright gold
  '#ff6b66', // bright coral red
  '#fda4af', // soft rose
  '#93c5fd', // bright sky blue
  '#5eead4', // bright teal
  '#f8fafc', // pure sparkle
];

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerRadius: number
) {
  const innerRadius = outerRadius * 0.38;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function NewYearGreeting() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const [year, setYear] = useState(2027);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showReplayPill, setShowReplayPill] = useState(false);
  const [replayPillDismissed, setReplayPillDismissed] = useState(false);
  const [celebrationRun, setCelebrationRun] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const remainingRef = useRef(AUTO_DISMISS_MS);
  const timerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const timerStartedAtRef = useRef<number>(0);

  const dismissCard = useCallback(() => {
    if (closeTimerRef.current !== null) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setIsCardOpen(false);
      setIsClosing(false);
      setShowReplayPill(true);
    }, 320);
  }, []);

  const triggerCelebration = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    remainingRef.current = AUTO_DISMISS_MS;
    setIsClosing(false);
    setIsPaused(false);
    setIsCardOpen(true);
    setCelebrationRun((prev) => prev + 1);
  }, []);

  // Initialize on client mount (SSR-safe & lint-clean)
  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      const currentYear = new Date().getFullYear();
      setYear(currentYear >= 2027 ? currentYear : 2027);

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      setReducedMotion(prefersReduced);

      setIsCardOpen(true);
      setCelebrationRun(1);
    }, 80);

    return () => {
      window.clearTimeout(openTimer);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  // Auto-dismiss countdown (pauses while hovering/focusing the card)
  useEffect(() => {
    if (!isCardOpen || isClosing || isPaused) return;

    timerStartedAtRef.current = performance.now();
    timerRef.current = window.setTimeout(() => {
      dismissCard();
    }, remainingRef.current);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const elapsed = performance.now() - timerStartedAtRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    };
  }, [isCardOpen, isClosing, isPaused, dismissCard]);

  // Escape key closes the greeting card
  useEffect(() => {
    if (!isCardOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismissCard();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isCardOpen, dismissCard]);

  // Canvas fireworks, side confetti cannons & twinkling sparkles
  useEffect(() => {
    if (celebrationRun === 0 || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const themeEl = document.querySelector('[data-theme]');
    const isDarkTheme = themeEl?.getAttribute('data-theme') === 'soft-dark';
    const palette = isDarkTheme ? SYNTREX_DARK_PALETTE : SYNTREX_LIGHT_PALETTE;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const confetti: ConfettiPiece[] = [];
    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];

    const pickColor = () => palette[Math.floor(Math.random() * palette.length)];

    const spawnConfettiBurst = (
      originX: number,
      originY: number,
      count: number,
      angleCenter: number,
      spread: number,
      speedMin: number,
      speedMax: number
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = angleCenter + randomBetween(-spread / 2, spread / 2);
        const speed = randomBetween(speedMin, speedMax);
        const shapeRoll = Math.random();
        const shape: ConfettiPiece['shape'] =
          shapeRoll < 0.62 ? 'ribbon' : shapeRoll < 0.84 ? 'circle' : 'star';
        confetti.push({
          x: originX + randomBetween(-14, 14),
          y: originY + randomBetween(-10, 10),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: shape === 'star' ? randomBetween(5, 8.5) : randomBetween(5, 9),
          widthRatio: randomBetween(0.35, 0.58),
          color: pickColor(),
          rotation: randomBetween(0, Math.PI * 2),
          rotationSpeed: randomBetween(-0.14, 0.14),
          tilt: randomBetween(0, Math.PI * 2),
          tiltSpeed: randomBetween(0.06, 0.16),
          swayOffset: randomBetween(0, Math.PI * 2),
          shape,
          life: 0,
          maxLife: randomBetween(3.2, 5.4),
        });
      }
    };

    const spawnTopShower = (count: number) => {
      for (let i = 0; i < count; i++) {
        const shapeRoll = Math.random();
        const shape: ConfettiPiece['shape'] =
          shapeRoll < 0.55 ? 'ribbon' : shapeRoll < 0.8 ? 'circle' : 'star';
        confetti.push({
          x: randomBetween(0, width),
          y: randomBetween(-height * 0.25, -16),
          vx: randomBetween(-40, 40),
          vy: randomBetween(70, 165),
          size: shape === 'star' ? randomBetween(4.5, 8) : randomBetween(4.5, 8.5),
          widthRatio: randomBetween(0.36, 0.55),
          color: pickColor(),
          rotation: randomBetween(0, Math.PI * 2),
          rotationSpeed: randomBetween(-0.1, 0.1),
          tilt: randomBetween(0, Math.PI * 2),
          tiltSpeed: randomBetween(0.05, 0.13),
          swayOffset: randomBetween(0, Math.PI * 2),
          shape,
          life: 0,
          maxLife: randomBetween(3.5, 5.8),
        });
      }
    };

    const launchRocket = (xRatio: number, targetYRatio: number) => {
      const x = width * xRatio;
      const targetY = height * targetYRatio;
      rockets.push({
        x,
        y: height + 10,
        vx: randomBetween(-22, 22),
        vy: -randomBetween(520, 660),
        targetY,
        color: pickColor(),
        trail: [],
      });
    };

    const explodeRocket = (rocket: FireworkRocket) => {
      const sparkCount = width < 640 ? 34 : 52;
      const secondaryColor = pickColor();
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + randomBetween(-0.08, 0.08);
        const speed = randomBetween(85, 250);
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? secondaryColor : rocket.color,
          size: randomBetween(1.8, 3.3),
          life: 0,
          maxLife: randomBetween(1.05, 1.85),
          decay: randomBetween(0.955, 0.975),
          twinkleOffset: randomBetween(0, Math.PI * 2),
          trail: [],
        });
      }
    };

    // Initial celebratory cannons from both lower corners + gentle top shower
    const isMobile = width < 640;
    const sideCount = isMobile ? 28 : 44;
    spawnConfettiBurst(0, height * 0.68, sideCount, -Math.PI * 0.31, 0.55, 360, 680);
    spawnConfettiBurst(width, height * 0.68, sideCount, -Math.PI * 0.69, 0.55, 360, 680);
    spawnTopShower(isMobile ? 26 : 46);

    // Staggered firework launches
    const scheduledTimeouts: number[] = [];
    const launchSchedule: Array<[number, number, number]> = [
      [150, 0.2, 0.24],
      [420, 0.8, 0.22],
      [980, 0.32, 0.16],
      [1550, 0.72, 0.19],
      [2200, 0.16, 0.28],
      [2850, 0.84, 0.26],
      [3500, 0.5, 0.14],
    ];
    for (const [delay, xRatio, yRatio] of launchSchedule) {
      scheduledTimeouts.push(
        window.setTimeout(() => launchRocket(xRatio, yRatio), delay)
      );
    }

    // Second light confetti puff around 1.15s
    scheduledTimeouts.push(
      window.setTimeout(() => {
        spawnConfettiBurst(
          width * 0.1,
          height * 0.45,
          isMobile ? 16 : 24,
          -Math.PI * 0.35,
          0.6,
          240,
          460
        );
        spawnConfettiBurst(
          width * 0.9,
          height * 0.45,
          isMobile ? 16 : 24,
          -Math.PI * 0.65,
          0.6,
          240,
          460
        );
      }, 1150)
    );

    startTimeRef.current = performance.now();
    let lastFrameTime = startTimeRef.current;

    const animate = (now: number) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      const elapsedMs = now - startTimeRef.current;

      ctx.clearRect(0, 0, width, height);

      // Update & render rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 190 * dt;

        if (r.trail.length > 1) {
          ctx.save();
          for (let t = 0; t < r.trail.length - 1; t++) {
            const p0 = r.trail[t];
            const p1 = r.trail[t + 1];
            const alpha = (t / r.trail.length) * 0.65;
            ctx.strokeStyle = r.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 2.2 * (t / r.trail.length + 0.3);
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
          ctx.fillStyle = r.color;
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (r.y <= r.targetY || r.vy >= -40) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      // Update & render firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= Math.pow(s.decay, dt * 60);
        s.vy *= Math.pow(s.decay, dt * 60);
        s.vy += 120 * dt;

        const progress = s.life / s.maxLife;
        if (progress >= 1) {
          sparks.splice(i, 1);
          continue;
        }

        const twinkle = 0.72 + 0.28 * Math.sin(s.life * 22 + s.twinkleOffset);
        const alpha = (1 - progress * progress) * twinkle;

        ctx.save();
        if (s.trail.length > 1) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.72;
          ctx.lineCap = 'round';
          for (let t = 0; t < s.trail.length - 1; t++) {
            ctx.globalAlpha = alpha * ((t + 1) / s.trail.length) * 0.52;
            ctx.beginPath();
            ctx.moveTo(s.trail[t].x, s.trail[t].y);
            ctx.lineTo(s.trail[t + 1].x, s.trail[t + 1].y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & render confetti ribbons & sparkles
      for (let i = confetti.length - 1; i >= 0; i--) {
        const p = confetti[i];
        p.life += dt;
        if (p.life >= p.maxLife || p.y > height + 40) {
          confetti.splice(i, 1);
          continue;
        }

        p.vx *= Math.pow(0.985, dt * 60);
        p.vy = Math.min(p.vy + 290 * dt, 340);
        p.x += (p.vx + Math.sin(p.life * 3.4 + p.swayOffset) * 28) * dt;
        p.y += p.vy * dt;
        p.rotation += p.rotationSpeed * dt * 60;
        p.tilt += p.tiltSpeed * dt * 60;

        const fadeStart = p.maxLife * 0.72;
        const alpha =
          p.life > fadeStart
            ? Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart))
            : 0.92;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.shape === 'ribbon') {
          const flutterScaleY = Math.max(0.2, Math.abs(Math.cos(p.tilt)));
          ctx.scale(1, flutterScaleY);
          ctx.fillRect(
            -p.size,
            -p.size * p.widthRatio,
            p.size * 2,
            p.size * p.widthRatio * 2
          );
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.52, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawFourPointStar(ctx, 0, 0, p.size);
        }
        ctx.restore();
      }

      const hasActiveParticles =
        rockets.length > 0 || sparks.length > 0 || confetti.length > 0;
      if (hasActiveParticles || elapsedMs < CELEBRATION_DURATION_MS) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      for (const id of scheduledTimeouts) window.clearTimeout(id);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [celebrationRun, reducedMotion]);

  return (
    <>
      {/* Non-blocking celebratory fireworks & confetti layer */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70]"
        />
      )}

      {/* Elegant Happy New Year greeting dialog */}
      {isCardOpen && (
        <div
          className={`fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ${
            isClosing ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          onClick={dismissCard}
        >
          {/* Soft backdrop that keeps the hero & fireworks glowing behind */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-slate-950/25 backdrop-blur-[2px]"
          />

          <div
            role="dialog"
            aria-modal="false"
            aria-labelledby="ny-greeting-title"
            aria-describedby="ny-greeting-desc"
            onClick={(event) => event.stopPropagation()}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className={`ny-greeting-card relative w-full max-w-[440px] rounded-3xl p-[2px] shadow-2xl shadow-slate-950/25 transition-all duration-300 ${
              isClosing ? 'scale-95 opacity-0' : 'ny-card-in'
            }`}
          >
            <div className="ny-greeting-surface relative overflow-hidden rounded-[calc(1.5rem-2px)] px-6 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 text-center">
              {/* Soft celebratory top glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(254,241,4,0.28)_0%,_rgba(230,9,5,0.12)_45%,_transparent_75%)] blur-xl"
              />

              {/* Close button */}
              <button
                type="button"
                aria-label="Close Happy New Year greeting"
                onClick={dismissCard}
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Brand mark */}
              <div className="relative mx-auto mb-4 flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BRAND_LOGO}
                  alt="SYNTREX DIAGNOSTICS"
                  className="h-10 w-auto object-contain"
                />
              </div>

              {/* Festive badge */}
              <div className="relative inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-900 mb-4">
                <Sparkles
                  className="h-3.5 w-3.5 text-amber-600 ny-float"
                  aria-hidden="true"
                />
                <span>Welcome {year}</span>
              </div>

              {/* Main celebratory title */}
              <h2
                id="ny-greeting-title"
                className="relative font-display text-3xl sm:text-[2.25rem] font-extrabold leading-[1.1] tracking-tight mb-2"
              >
                <span className="ny-title-gradient">Happy New Year</span>
                <span className="block font-mono text-4xl sm:text-[2.75rem] font-bold tracking-tight text-amber-600 ny-year-accent mt-1 tabular-nums">
                  {year}
                </span>
              </h2>

              {/* Delicate divider */}
              <div
                aria-hidden="true"
                className="mx-auto my-4 flex w-28 items-center justify-center gap-2"
              >
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/80" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#e60905]" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400/80" />
              </div>

              {/* Warm message */}
              <p
                id="ny-greeting-desc"
                className="relative text-sm sm:text-[0.95rem] leading-relaxed text-slate-600 max-w-sm mx-auto mb-5"
              >
                Wishing you and your loved ones good health, joy, and bright new
                beginnings. Thank you for trusting{' '}
                <span className="font-semibold text-slate-900">
                  SYNTREX DIAGNOSTICS
                </span>{' '}
                with your care.
              </p>

              {/* Service highlight chip */}
              <p className="relative inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-medium text-blue-700 mb-6">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#e60905]"
                  aria-hidden="true"
                />
                Open 24×7 · Serving you all 365 days
              </p>

              {/* Primary CTA */}
              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={dismissCard}
                  className="brand-logo-button w-full sm:w-auto px-7 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 cursor-pointer"
                >
                  Continue to Website
                </button>
              </div>

              {/* Auto-dismiss progress bar */}
              {!isClosing && !reducedMotion && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 bg-slate-200/70"
                >
                  <div
                    className="ny-progress-bar h-full bg-gradient-to-r from-[#052057] via-[#e60905] to-[#fef104]"
                    style={{
                      animationDuration: `${AUTO_DISMISS_MS}ms`,
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle corner replay pill shown after closing the greeting */}
      {showReplayPill && !isCardOpen && !replayPillDismissed && (
        <div className="ny-replay-pill fixed bottom-4 right-4 z-40 inline-flex items-center rounded-full border border-amber-300/90 bg-white/95 shadow-lg shadow-slate-950/15 backdrop-blur-md overflow-hidden animate-enter">
          <button
            type="button"
            onClick={triggerCelebration}
            className="ny-replay-btn inline-flex items-center gap-2 pl-3.5 pr-2.5 py-2 text-xs font-semibold text-slate-800 hover:text-amber-700 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            <span>Happy New Year {year}</span>
          </button>
          <button
            type="button"
            aria-label="Hide New Year badge"
            onClick={() => setReplayPillDismissed(true)}
            className="pr-2.5 pl-1.5 py-2 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
