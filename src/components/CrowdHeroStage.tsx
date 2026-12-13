import { useEffect, useMemo, useRef, useState } from 'react';
import type { HeroInteraction } from '../content';
import { CheckIcon, TaktisMark } from './Icons';

const BUYER_SRCS = [
  '/peeps/buyer-01.svg',
  '/peeps/buyer-02.svg',
  '/peeps/buyer-03.svg',
  '/peeps/buyer-04.svg',
  '/peeps/buyer-05.svg',
  '/peeps/buyer-06.svg',
  '/peeps/buyer-07.svg',
  '/peeps/buyer-08.svg',
  '/peeps/buyer-09.svg',
  '/peeps/buyer-10.svg',
  '/peeps/buyer-11.svg',
  '/peeps/buyer-12.svg',
] as const;

type CrowdLane = 'far' | 'mid';

type CrowdActor = {
  id: number;
  src: string;
  lane: CrowdLane;
  xPct: number;
  dir: 1 | -1;
  speedPct: number;
  bottomPx: number;
  scale: number;
  bobDur: number;
  bobDelay: number;
  phase: 'walking' | 'connected';
};

type ActiveConnection = {
  slot: 0 | 1;
  actorId: number;
  scale: number;
  interaction: HeroInteraction;
  stage: 'inbound' | 'resolved';
  progress: number;
  sharpened: boolean;
};

function createInitialActors(): CrowdActor[] {
  const specs: { lane: CrowdLane; count: number; bottomBase: number; scale: number; speedBase: number }[] = [
    { lane: 'far', count: 8, bottomBase: 36, scale: 0.78, speedBase: 2.3 },
    { lane: 'mid', count: 8, bottomBase: 6, scale: 0.94, speedBase: 3.3 },
  ];
  const list: CrowdActor[] = [];
  let id = 0;
  specs.forEach((spec, laneIdx) => {
    for (let i = 0; i < spec.count; i++) {
      const idx = id++;
      const dir: 1 | -1 = (i + laneIdx) % 2 === 0 ? 1 : -1;
      // Spread cleanly across [6..94] avoid center bunching on frame 0
      const step = 92 / spec.count;
      const offset = laneIdx === 0 ? 4 : 9;
      list.push({
        id: idx,
        src: BUYER_SRCS[idx % BUYER_SRCS.length],
        lane: spec.lane,
        xPct: (offset + i * step) % 96 + 2,
        dir,
        speedPct: spec.speedBase + ((idx * 7) % 5) * 0.28,
        bottomPx: spec.bottomBase + ((idx * 5) % 3) * 4,
        scale: spec.scale,
        bobDur: 0.95 + ((idx * 3) % 5) * 0.08,
        bobDelay: -((idx * 0.37) % 1.4),
        phase: 'walking',
      });
    }
  });
  return list;
}

export function CrowdHeroStage({
  interactions,
  sellerBadge,
  buyerBadge,
}: {
  interactions: HeroInteraction[];
  sellerBadge: string;
  buyerBadge: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ w: 1120, h: 410, hubX: 560, hubY: 32, sellerY: 225 });
  const [actors, setActors] = useState<CrowdActor[]>(() => createInitialActors());
  const [connections, setConnections] = useState<ActiveConnection[]>(() => {
    // Seed 2 initial active connected buyers (one on each wing) for immediate visual clarity + SSR/reduced-motion
    const first = interactions[0];
    const second = interactions[1] ?? interactions[0];
    return [
      {
        slot: 0,
        actorId: 9,
        scale: 0.96,
        interaction: first,
        stage: 'resolved',
        progress: 1,
        sharpened: true,
      },
      {
        slot: 1,
        actorId: 14,
        scale: 0.96,
        interaction: second,
        stage: 'inbound',
        progress: 0.65,
        sharpened: true,
      },
    ];
  });
  const [typedText, setTypedText] = useState(interactions[0]?.automationLine ?? '');
  const [activeLabel, setActiveLabel] = useState(interactions[0]?.automationLabel ?? 'TAKTIS');

  const actorsRef = useRef(actors);
  actorsRef.current = actors;
  const connectionsRef = useRef(connections);
  connectionsRef.current = connections;

  const isReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (!interactions.length) return;
    setActiveLabel(interactions[0].automationLabel);
    setTypedText(interactions[0].automationLine);
  }, [interactions]);

  // Measure geometry for crisp SVG arcs between TAKTIS hub, Seller, and connected Buyers
  useEffect(() => {
    const measure = () => {
      const st = stageRef.current;
      const hb = hubRef.current;
      if (!st) return;
      const sr = st.getBoundingClientRect();
      const w = sr.width || 1120;
      const h = sr.height || 410;
      let hubX = w / 2;
      let hubY = 28;
      if (hb) {
        const hr = hb.getBoundingClientRect();
        if (hr.width > 0) {
          hubX = hr.left - sr.left + hr.width / 2;
          hubY = hr.top - sr.top + hr.height / 2;
        }
      }
      setStageSize({ w, h, hubX, hubY, sellerY: Math.max(hubY + 70, h - 185) });
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' && stageRef.current ? new ResizeObserver(measure) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Main Crowd Walking + Seller <-> Buyer TAKTIS Connection Loop
  useEffect(() => {
    if (isReducedMotion) return;

    // Reset initial seed on live animation mount and let the real scheduler drive cycles cleanly
    const initial = createInitialActors();
    setActors(initial);
    actorsRef.current = initial;
    setConnections([]);
    connectionsRef.current = [];

    let raf = 0;
    let lastTs = performance.now();
    let cycleIdx = 0;
    let nextConnectAt = performance.now() + 450;
    const activeTimers: number[] = [];

    const scheduleTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      activeTimers.push(id);
      return id;
    };

    const spawnConnection = () => {
      const currConns = connectionsRef.current;
      const isNarrow = (stageRef.current?.clientWidth || 1024) < 640;
      if (isNarrow && currConns.length >= 1) return;
      const usedSlots = new Set(currConns.map((c) => c.slot));
      const freeSlot: 0 | 1 | null = !usedSlots.has(0) ? 0 : !usedSlots.has(1) ? 1 : null;
      if (freeSlot === null) return;

      const wantLeft = freeSlot === 0;
      const inLeftWing = (x: number, end: number) => x >= 10 && x <= 30 && end >= 10 && end <= 30;
      const inRightWing = (x: number, end: number) => x >= 70 && x <= 90 && end >= 70 && end <= 90;
      const inSafeOuterWing = (x: number, end: number) =>
        (x >= 8 && x <= 33 && end >= 8 && end <= 33) || (x >= 67 && x <= 92 && end >= 67 && end <= 92);

      const primary = actorsRef.current.filter((a) => {
        if (a.lane !== 'mid' || a.phase !== 'walking') return false;
        const endX = a.xPct + a.dir * a.speedPct * 3.3;
        return wantLeft ? inLeftWing(a.xPct, endX) : inRightWing(a.xPct, endX);
      });
      const fallback = primary.length
        ? primary
        : actorsRef.current.filter((a) => {
            if (a.lane !== 'mid' || a.phase !== 'walking') return false;
            const endX = a.xPct + a.dir * a.speedPct * 3.3;
            return inSafeOuterWing(a.xPct, endX);
          });
      if (!fallback.length) return;

      const picked = fallback[Math.floor(Math.random() * fallback.length)];
      const interaction = interactions[cycleIdx % interactions.length];
      cycleIdx++;

      setActors((prev) => prev.map((a) => (a.id === picked.id ? { ...a, phase: 'connected' } : a)));

      // Put connected buyer in Layer 4 (z-30), starting slightly blurred then immediately clearing blur
      const conn: ActiveConnection = {
        slot: freeSlot,
        actorId: picked.id,
        scale: picked.scale * 1.04,
        interaction,
        stage: 'inbound',
        progress: 0,
        sharpened: false,
      };

      setConnections((prev) => [...prev.filter((c) => c.slot !== freeSlot), conn]);
      setActiveLabel(interaction.automationLabel);
      setTypedText('');

      // Clear blur in next animation frame so CSS transition runs smoothly
      requestAnimationFrame(() => {
        setConnections((prev) =>
          prev.map((c) => (c.slot === freeSlot && c.actorId === picked.id ? { ...c, sharpened: true } : c)),
        );
      });

      // Fast typewriter line (~650ms total)
      const line = interaction.automationLine;
      const charStep = Math.max(12, Math.floor(650 / Math.max(1, line.length)));
      for (let i = 1; i <= line.length; i++) {
        scheduleTimer(() => {
          setTypedText(line.slice(0, i));
        }, 120 + i * charStep);
      }

      // Fast arc travel progress
      scheduleTimer(() => {
        const startArc = performance.now();
        const stepArc = (now: number) => {
          const p = Math.min(1, (now - startArc) / 680);
          setConnections((prev) =>
            prev.map((c) => (c.slot === freeSlot && c.actorId === picked.id ? { ...c, progress: p } : c)),
          );
          if (p < 1) requestAnimationFrame(stepArc);
        };
        requestAnimationFrame(stepArc);
      }, 220);

      // Switch to resolved fast reply at ~1050ms
      scheduleTimer(() => {
        setConnections((prev) =>
          prev.map((c) =>
            c.slot === freeSlot && c.actorId === picked.id ? { ...c, stage: 'resolved', progress: 1 } : c,
          ),
        );
      }, 1050);

      // Re-blur briefly before returning to blurred Layer 2 crowd
      scheduleTimer(() => {
        setConnections((prev) =>
          prev.map((c) => (c.slot === freeSlot && c.actorId === picked.id ? { ...c, sharpened: false } : c)),
        );
      }, 2950);

      // Return buyer back to blurred walking crowd in Layer 2
      scheduleTimer(() => {
        setConnections((prev) => prev.filter((c) => !(c.slot === freeSlot && c.actorId === picked.id)));
        setActors((prev) =>
          prev.map((a) =>
            a.id === picked.id ? { ...a, phase: 'walking' } : a,
          ),
        );
      }, 3300);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      // Keep ALL crowd actors moving continuously (never freeze connected buyers at their step)
      setActors((prev) =>
        prev.map((a) => {
          let nextX = a.xPct + a.dir * a.speedPct * dt;
          if (nextX > 106) nextX = -6;
          if (nextX < -6) nextX = 106;
          return { ...a, xPct: nextX };
        }),
      );

      if (now >= nextConnectAt) {
        spawnConnection();
        nextConnectAt = now + 1850;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      activeTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [interactions, isReducedMotion]);

  const connectedIds = new Set(connections.map((c) => c.actorId));
  const actorsById = new Map(actors.map((a) => [a.id, a]));

  // Dynamic viewport-responsive figure & head-ring sizing (shared identically between DOM and SVG anchor math)
  const midImgH = Math.round(Math.min(250, Math.max(136, stageSize.h * 0.56)));
  const farImgH = Math.round(midImgH * 0.84);
  const sellerImgH = Math.round(midImgH * 1.16);
  const ringSize = Math.round(midImgH * 0.3);
  const ringCenterFromTop = midImgH * 0.128;
  const ringTop = Math.round(ringCenterFromTop - ringSize / 2);
  const pillMarginBottom = Math.max(10, Math.abs(Math.min(0, ringTop)) + 8);

  return (
    <div className="relative mt-2 flex w-full flex-1 flex-col sm:mt-3">
      {/* Top TAKTIS Automation Hub + Typewriter Bar feeding the Seller & Buyers */}
      <div className="relative z-40 flex shrink-0 flex-col items-center px-4">
        <div
          ref={hubRef}
          className="hero-taktis-beacon mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent shadow-elevated sm:h-12 sm:w-12"
          aria-hidden="true"
        >
          <TaktisMark className="h-6 w-6" />
        </div>

        <div className="inline-flex max-w-[92vw] items-center gap-2.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 shadow-elevated">
          <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
            {activeLabel}
          </span>
          <span className="truncate text-xs font-medium text-foreground sm:text-sm">
            {typedText}
            <span className="crowd-cursor" aria-hidden="true" />
          </span>
        </div>

        {/* Vertical conduit connecting TAKTIS Hub directly down to the standing Seller upfront */}
        <div className="mx-auto h-4 w-0.5 bg-accentBright/80" aria-hidden="true" />
      </div>

      {/* =====================================================================
          5-Layer Composition Stage (back -> front):
          1. data-hero-layer="background"       (z-0)
          2. data-hero-layer="crowds"           (z-10, 100% opaque, soft blur)
          3. data-hero-layer="gradient-blur"    (z-20, light -> strong -> light, edge faded)
          4. data-hero-layer="connected-buyers" (z-30, continuous walk, sharp moment, head-ring tracked)
          5. data-hero-layer="taktis-user"      (z-40, still upfront Seller)
         ===================================================================== */}
      <div ref={stageRef} className="hero-crowd-stage overflow-hidden" aria-hidden="true">
        {/* Layer 1: Hero Background */}
        <div
          data-hero-layer="background"
          className="crowd-hero-glow pointer-events-none absolute inset-0 z-0"
        />

        {/* Layer 2: Walking Buyer Crowds (blurred a bit, NEVER translucent) */}
        <div
          data-hero-layer="crowds"
          className="hero-crowd-track pointer-events-none absolute inset-0 z-10"
        >
          {actors.map((actor) => {
            const isElevated = connectedIds.has(actor.id);
            const imgHeightPx = actor.lane === 'far' ? farImgH : midImgH;
            const blurClass = actor.lane === 'far' ? 'peep-crowd-far' : 'peep-crowd-mid';

            return (
              <div
                key={actor.id}
                data-crowd-actor={actor.id}
                className="hero-crowd-person"
                style={{
                  left: `${actor.xPct.toFixed(3)}%`,
                  bottom: `${actor.bottomPx}px`,
                  opacity: 1,
                  visibility: isElevated ? 'hidden' : 'visible',
                  transform: `translate3d(-50%, 0, 0) scale(${actor.scale})`,
                  zIndex: actor.lane === 'far' ? 1 : 4,
                }}
              >
                <div
                  className="hero-crowd-bob"
                  style={
                    {
                      '--bob-dur': `${actor.bobDur.toFixed(2)}s`,
                      '--bob-delay': `${actor.bobDelay.toFixed(2)}s`,
                    } as React.CSSProperties
                  }
                >
                  <img
                    src={actor.src}
                    alt=""
                    draggable={false}
                    className={`peep-figure w-auto ${blurClass}`}
                    style={{
                      height: `${imgHeightPx}px`,
                      opacity: 1,
                      transform: actor.dir < 0 ? 'scaleX(-1)' : undefined,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Layer 3: Gradient Blur Effect (light -> strong -> light vertically, faded at horizontal screen edges) */}
        <div
          data-hero-layer="gradient-blur"
          className="pointer-events-none absolute inset-0 z-20"
        >
          <div className="hero-grad-blur-strip-1 absolute inset-0" />
          <div className="hero-grad-blur-strip-2 absolute inset-0" />
          <div className="hero-grad-blur-strip-3 absolute inset-0" />
          <div className="hero-grad-blur-strip-4 absolute inset-0" />
          <div className="hero-grad-tint absolute inset-0" />
        </div>

        {/* Layer 4: Connected Buyers (elevated above gradient blur, keep walking while tracked at head ring) */}
        <div
          data-hero-layer="connected-buyers"
          className="pointer-events-none absolute inset-0 z-30"
        >
          {/* Fast Seller <-> TAKTIS <-> Buyer Automation Arcs anchored to connected head circles */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <filter id="taktis-arc-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Seller stem pulse up to TAKTIS Hub */}
            <line
              x1={stageSize.w / 2}
              y1={Math.max(40, stageSize.h - (sellerImgH + 34))}
              x2={stageSize.w / 2}
              y2={0}
              stroke="var(--accent-bright)"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.75"
            />

            {connections.map((conn) => {
              const actor = actorsById.get(conn.actorId);
              if (!actor) return null;

              const hx = (actor.xPct / 100) * stageSize.w;
              const hy = stageSize.h - (actor.bottomPx + (midImgH - ringCenterFromTop) * conn.scale);
              const ringRadius = (ringSize / 2) * conn.scale;

              const sx = stageSize.w / 2;
              const sy = 0;
              const cx = (sx + hx) / 2;
              const cy = Math.max(10, sy + (hy - sy) * 0.14);

              const vx = hx - cx;
              const vy = hy - cy;
              const len = Math.hypot(vx, vy) || 1;
              const bx = hx - (vx / len) * ringRadius;
              const by = hy - (vy / len) * ringRadius;

              const t = conn.stage === 'resolved' ? 1 - (1 - conn.progress) * 0.15 : conn.progress;
              const inv = 1 - t;
              const dx = inv * inv * sx + 2 * inv * t * cx + t * t * bx;
              const dy = inv * inv * sy + 2 * inv * t * cy + t * t * by;

              return (
                <g key={`${conn.slot}-${conn.actorId}`}>
                  <path
                    d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`}
                    fill="none"
                    stroke="var(--accent-bright)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <circle
                    cx={dx}
                    cy={dy}
                    r="4.5"
                    fill="var(--accent-bright)"
                    filter="url(#taktis-arc-glow)"
                    opacity={conn.progress > 0 && conn.progress < 1 ? 1 : 0.9}
                  />
                </g>
              );
            })}
          </svg>

          {/* Mobile (<640px): single centered non-clipping callout pill for the active connected buyer */}
          {connections[0] && (
            <div className="pointer-events-none absolute inset-x-3 top-2 z-[36] flex justify-center sm:hidden">
              <div
                className={`surface-card flex max-w-full items-center gap-2 rounded-xl px-2.5 py-1 shadow-elevated ${
                  connections[0].stage === 'resolved' ? 'border border-accent/60' : 'border border-hairline'
                }`}
              >
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium ${
                    connections[0].stage === 'resolved'
                      ? 'bg-accent text-accentForeground'
                      : 'bg-accent/15 text-accent'
                  }`}
                >
                  {connections[0].stage === 'resolved'
                    ? connections[0].interaction.resolvedTag
                    : connections[0].interaction.buyerTag}
                </span>
                <span className="truncate text-[11px] font-medium text-foreground">
                  {connections[0].stage === 'resolved'
                    ? connections[0].interaction.resolvedReply
                    : connections[0].interaction.buyerSignal}
                </span>
                {connections[0].stage === 'resolved' && (
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>
                )}
              </div>
            </div>
          )}

          {connections.map((conn) => {
            const actor = actorsById.get(conn.actorId);
            if (!actor) return null;

            const isResolved = conn.stage === 'resolved';
            return (
              <div
                key={`buyer-node-${conn.slot}-${conn.actorId}`}
                data-connected-buyer={conn.actorId}
                className="hero-crowd-person"
                style={{
                  left: `${actor.xPct.toFixed(3)}%`,
                  bottom: `${actor.bottomPx}px`,
                  opacity: 1,
                  transform: `translate3d(-50%, 0, 0) scale(${conn.scale})`,
                  zIndex: 32,
                }}
              >
                {/* Floating Seller <-> Buyer status pill above buyer on sm+ viewports */}
                <div
                  className={`hidden justify-center sm:flex ${
                    actor.xPct < 50 ? '-translate-x-4' : 'translate-x-4'
                  }`}
                  style={{ marginBottom: `${pillMarginBottom}px` }}
                >
                  <div
                    className={`surface-card flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1 shadow-elevated ${
                      isResolved ? 'border border-accent/60' : 'border border-hairline'
                    }`}
                  >
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
                        isResolved ? 'bg-accent text-accentForeground' : 'bg-accent/15 text-accent'
                      }`}
                    >
                      {isResolved ? conn.interaction.resolvedTag : conn.interaction.buyerTag}
                    </span>
                    <span className="max-w-[165px] truncate text-xs font-medium text-foreground lg:max-w-[195px]">
                      {isResolved ? conn.interaction.resolvedReply : conn.interaction.buyerSignal}
                    </span>
                    {isResolved && (
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                        <CheckIcon className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Unblurred, crisp connected Buyer figure still walking inside locked head circle */}
                <div className="relative flex justify-center">
                  <div
                    className={`peep-ring pointer-events-none absolute z-10 rounded-full border-2 border-dashed border-accentBright transition-opacity duration-300 ${
                      conn.sharpened ? 'opacity-85' : 'opacity-0'
                    }`}
                    style={{
                      top: `${ringTop}px`,
                      width: `${ringSize}px`,
                      height: `${ringSize}px`,
                    }}
                  />
                  <div
                    className="hero-crowd-bob"
                    style={
                      {
                        '--bob-dur': `${actor.bobDur.toFixed(2)}s`,
                        '--bob-delay': `${actor.bobDelay.toFixed(2)}s`,
                      } as React.CSSProperties
                    }
                  >
                    <img
                      src={actor.src}
                      alt=""
                      draggable={false}
                      className={`peep-figure w-auto ${
                        conn.sharpened ? 'peep-connected-sharp' : 'peep-crowd-mid'
                      }`}
                      style={{
                        height: `${midImgH}px`,
                        opacity: 1,
                        transform: actor.dir < 0 ? 'scaleX(-1)' : undefined,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Layer 5: The TAKTIS User (Seller) — upfront, standing still, closer to screen */}
        <div
          data-hero-layer="taktis-user"
          className="pointer-events-none absolute bottom-0 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center"
        >
          <div className="mb-1.5 flex items-center gap-2 whitespace-nowrap rounded-full border border-accent/50 bg-surface px-3 py-1 shadow-elevated">
            <span className="h-2 w-2 rounded-full bg-accentBright" />
            <span className="font-mono text-[11px] font-medium text-foreground">{sellerBadge}</span>
          </div>
          <img
            src="/peeps/seller.svg"
            alt=""
            draggable={false}
            className="peep-figure peep-seller-sharp w-auto"
            style={{ height: `${sellerImgH}px`, opacity: 1 }}
          />
          <span className="sr-only">{buyerBadge}</span>
        </div>
      </div>
    </div>
  );
}
