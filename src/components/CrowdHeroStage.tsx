import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { heroFigureSizes } from '../lib/heroLayout';
import type { HeroInteraction } from '../content';
import { useLang } from '../i18n';
import { CheckIcon } from './Icons';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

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

type CrowdLane = 'far' | 'mid' | 'near';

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
  stage: 'inbound' | 'processing' | 'resolved';
  progress: number;
  sharpened: boolean;
};

function createInitialActors(): CrowdActor[] {
  const specs: { lane: CrowdLane; count: number; bottomBase: number; scale: number; speedBase: number; offset: number }[] = [
    { lane: 'far', count: 14, bottomBase: 28, scale: 0.94, speedBase: 2.1, offset: 2 },
    { lane: 'mid', count: 14, bottomBase: 14, scale: 0.97, speedBase: 2.8, offset: 5.5 },
    { lane: 'near', count: 12, bottomBase: 2, scale: 1.0, speedBase: 3.4, offset: 8.5 },
  ];
  const list: CrowdActor[] = [];
  let id = 0;
  specs.forEach((spec, laneIdx) => {
    for (let i = 0; i < spec.count; i++) {
      const idx = id++;
      const dir: 1 | -1 = (i + laneIdx) % 2 === 0 ? 1 : -1;
      const step = 96 / spec.count;
      list.push({
        id: idx,
        src: BUYER_SRCS[(idx * 5 + laneIdx * 3) % BUYER_SRCS.length],
        lane: spec.lane,
        xPct: ((spec.offset + i * step) % 98) + 1,
        dir,
        speedPct: spec.speedBase + ((idx * 7) % 5) * 0.25,
        bottomPx: spec.bottomBase + ((idx * 5) % 3) * 4,
        scale: spec.scale,
        bobDur: 0.92 + ((idx * 3) % 5) * 0.08,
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
  sellerBadge?: string;
  buyerBadge: string;
}) {
  const { lang } = useLang();
  const resolvedSellerBadge = sellerBadge ?? (lang === 'en' ? 'You' : 'Anda');
  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ w: 1120, h: 410, hubX: 560, hubY: 32, sellerY: 225 });
  const stageSizeRef = useRef(stageSize);
  stageSizeRef.current = stageSize;

  // Static actor list for React structure; live xPct & phase are mutated in actorsRef.current
  const actors = useMemo(() => createInitialActors(), []);
  const actorsByLane = useMemo(
    () => ({
      far: actors.filter((a) => a.lane === 'far'),
      mid: actors.filter((a) => a.lane === 'mid'),
      near: actors.filter((a) => a.lane === 'near'),
    }),
    [actors],
  );

  const actorsRef = useRef<CrowdActor[] | null>(null);
  const actorsByIdRef = useRef<Map<number, CrowdActor> | null>(null);
  if (!actorsRef.current) {
    actorsRef.current = actors.map((a) => ({ ...a }));
  }
  if (!actorsByIdRef.current) {
    actorsByIdRef.current = new Map(actorsRef.current.map((a) => [a.id, a]));
  }

  const [connections, setConnections] = useState<ActiveConnection[]>(() => {
    // Seed 2 initial active connected buyers (one on each wing) for immediate visual clarity + SSR/reduced-motion
    const first = interactions[0];
    const second = interactions[1] ?? interactions[0];
    return [
      {
        slot: 0,
        actorId: 30,
        scale: 1.02,
        interaction: first,
        stage: 'resolved',
        progress: 1,
        sharpened: true,
      },
      {
        slot: 1,
        actorId: 37,
        scale: 1.02,
        interaction: second,
        stage: 'inbound',
        progress: 0.65,
        sharpened: true,
      },
    ];
  });

  const connectionsRef = useRef(connections);
  connectionsRef.current = connections;

  // DOM refs for direct 60fps compositor & SVG updates (zero React re-renders per frame)
  const crowdNodeRefs = useRef(new Map<number, HTMLDivElement>());
  const connNodeRefs = useRef(new Map<string, HTMLDivElement>());
  const calloutRefs = useRef(new Map<string, HTMLDivElement>());
  const arcPathRefs = useRef(new Map<string, SVGPathElement>());
  const arcDotRefs = useRef(new Map<string, SVGCircleElement>());
  const arcAnimRef = useRef(
    new Map<string, { stage: ActiveConnection['stage']; progress: number; startAt: number | null }>(),
  );

  const isReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const syncConnectedVisibility = useCallback((conns: ActiveConnection[]) => {
    const connectedSet = new Set(conns.map((c) => c.actorId));
    const list = actorsRef.current;
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      const el = crowdNodeRefs.current.get(a.id);
      if (!el) continue;
      const expected = connectedSet.has(a.id) ? 'hidden' : 'visible';
      if (el.style.visibility !== expected) {
        el.style.visibility = expected;
      }
    }
  }, []);

  const syncStageDom = useCallback((now: number) => {
    const size = stageSizeRef.current;
    const list = actorsRef.current;
    if (list) {
      for (let i = 0; i < list.length; i++) {
        const a = list[i];
        const el = crowdNodeRefs.current.get(a.id);
        if (!el) continue;
        const px = (a.xPct / 100) * size.w;
        el.style.transform = `translate3d(${px.toFixed(2)}px, 0, 0) translate3d(-50%, 0, 0) scale(${a.scale})`;
      }
    }

    const midImgH = Math.round(Math.min(285, Math.max(162, size.h * 0.65)));
    const ringSize = Math.round(midImgH * 0.3);
    const ringCenterFromTop = midImgH * 0.128;
    const actorsById = actorsByIdRef.current;
    const conns = connectionsRef.current;
    if (!actorsById) return;

    for (let i = 0; i < conns.length; i++) {
      const conn = conns[i];
      const actor = actorsById.get(conn.actorId);
      if (!actor) continue;

      const key = `${conn.slot}-${conn.actorId}`;
      const px = (actor.xPct / 100) * size.w;

      const connEl = connNodeRefs.current.get(key);
      if (connEl) {
        connEl.style.transform = `translate3d(${px.toFixed(2)}px, 0, 0) translate3d(-50%, 0, 0) scale(${conn.scale})`;
      }

      const calloutEl = calloutRefs.current.get(key);
      if (calloutEl) {
        const isLeft = actor.xPct < 50;
        calloutEl.classList.toggle('-translate-x-4', isLeft);
        calloutEl.classList.toggle('translate-x-4', !isLeft);
      }

      const meta = arcAnimRef.current.get(key);
      const stage = meta ? meta.stage : conn.stage;
      let progress = meta ? meta.progress : conn.progress;
      if (meta && stage === 'processing' && meta.startAt !== null) {
        progress = Math.min(1, Math.max(0, (now - meta.startAt) / 680));
        meta.progress = progress;
      }

      const hx = px;
      const hy = size.h - (actor.bottomPx + (midImgH - ringCenterFromTop) * conn.scale);
      const ringRadius = (ringSize / 2) * conn.scale;

      const sx = size.w / 2;
      const sy = 0;
      const cx = (sx + hx) / 2;
      const cy = Math.max(10, sy + (hy - sy) * 0.14);

      const vx = hx - cx;
      const vy = hy - cy;
      const len = Math.hypot(vx, vy) || 1;
      const bx = hx - (vx / len) * ringRadius;
      const by = hy - (vy / len) * ringRadius;

      const t = stage === 'resolved' ? 1 - (1 - progress) * 0.15 : progress;
      const inv = 1 - t;
      const dx = inv * inv * sx + 2 * inv * t * cx + t * t * bx;
      const dy = inv * inv * sy + 2 * inv * t * cy + t * t * by;

      const pathEl = arcPathRefs.current.get(key);
      if (pathEl) {
        pathEl.setAttribute(
          'd',
          `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,
        );
      }

      const dotEl = arcDotRefs.current.get(key);
      if (dotEl) {
        dotEl.setAttribute('cx', dx.toFixed(2));
        dotEl.setAttribute('cy', dy.toFixed(2));
        dotEl.setAttribute('opacity', progress > 0 && progress < 1 ? '1' : '0.9');
      }
    }
  }, []);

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
      const nextSize = { w, h, hubX, hubY, sellerY: Math.max(hubY + 70, h - 185) };
      stageSizeRef.current = nextSize;
      setStageSize((prev) =>
        prev.w === nextSize.w &&
        prev.h === nextSize.h &&
        prev.hubX === nextSize.hubX &&
        prev.hubY === nextSize.hubY &&
        prev.sellerY === nextSize.sellerY
          ? prev
          : nextSize,
      );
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

  // Keep DOM transforms, SVG geometry, and duplicate Layer 2 visibility synced on discrete state/size updates
  useIsomorphicLayoutEffect(() => {
    syncConnectedVisibility(connections);
    syncStageDom(typeof performance !== 'undefined' ? performance.now() : 0);
  }, [connections, stageSize, syncConnectedVisibility, syncStageDom]);

  // Main Crowd Walking + Seller <-> Buyer TAKTIS Connection Loop
  useEffect(() => {
    if (isReducedMotion) return;

    // Reset initial seed on live animation mount and let the real scheduler drive cycles cleanly
    const initial = createInitialActors();
    actorsRef.current = initial;
    actorsByIdRef.current = new Map(initial.map((a) => [a.id, a]));
    arcAnimRef.current.clear();
    setConnections([]);
    connectionsRef.current = [];
    syncConnectedVisibility([]);

    let cancelled = false;
    let isInView = true;
    let isDocVisible = typeof document === 'undefined' ? true : !document.hidden;
    let isRunning = false;
    let raf = 0;
    let lastTs = performance.now();
    let cycleIdx = 0;
    let nextConnectAt = lastTs + 450;
    const activeTimers = new Set<number>();

    const shouldRun = () => !cancelled && isInView && isDocVisible;

    const scheduleTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        activeTimers.delete(id);
        if (!cancelled) fn();
      }, ms);
      activeTimers.add(id);
      return id;
    };

    const spawnConnection = () => {
      const currConns = connectionsRef.current;
      const liveActors = actorsRef.current;
      if (!liveActors) return;

      const isNarrow = (stageRef.current?.clientWidth || 1024) < 640;
      if (isNarrow && currConns.length >= 1) return;
      const usedSlots = new Set(currConns.map((c) => c.slot));
      const freeSlot: 0 | 1 | null = !usedSlots.has(0) ? 0 : !usedSlots.has(1) ? 1 : null;
      if (freeSlot === null) return;

      const wantLeft = freeSlot === 0;
      const inLeftWing = (x: number, end: number) => x >= 16 && x <= 31 && end >= 16 && end <= 31;
      const inRightWing = (x: number, end: number) => x >= 69 && x <= 84 && end >= 69 && end <= 84;
      const inSafeOuterWing = (x: number, end: number) =>
        (x >= 15 && x <= 32 && end >= 15 && end <= 32) || (x >= 68 && x <= 85 && end >= 68 && end <= 85);

      const primary = liveActors.filter((a) => {
        if (a.lane !== 'near' || a.phase !== 'walking') return false;
        const endX = a.xPct + a.dir * a.speedPct * 3.3;
        return wantLeft ? inLeftWing(a.xPct, endX) : inRightWing(a.xPct, endX);
      });
      const fallback = primary.length
        ? primary
        : liveActors.filter((a) => {
            if (a.lane === 'far' || a.phase !== 'walking') return false;
            const endX = a.xPct + a.dir * a.speedPct * 3.3;
            return inSafeOuterWing(a.xPct, endX);
          });
      if (!fallback.length) return;

      const picked = fallback[Math.floor(Math.random() * fallback.length)];
      const interaction = interactions[cycleIdx % interactions.length];
      cycleIdx++;

      picked.phase = 'connected';
      const crowdEl = crowdNodeRefs.current.get(picked.id);
      if (crowdEl) {
        crowdEl.style.visibility = 'hidden';
      }

      const connKey = `${freeSlot}-${picked.id}`;
      arcAnimRef.current.set(connKey, { stage: 'inbound', progress: 0, startAt: null });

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

      // Clear blur in next animation frame so CSS transition runs smoothly
      requestAnimationFrame(() => {
        if (cancelled) return;
        setConnections((prev) =>
          prev.map((c) => (c.slot === freeSlot && c.actorId === picked.id ? { ...c, sharpened: true } : c)),
        );
      });

      // Fast arc travel progress (driven directly via SVG refs in tick())
      scheduleTimer(() => {
        const meta = arcAnimRef.current.get(connKey);
        if (meta) {
          meta.stage = 'processing';
          meta.progress = 0;
          meta.startAt = performance.now();
        }
        setConnections((prev) =>
          prev.map((c) =>
            c.slot === freeSlot && c.actorId === picked.id ? { ...c, stage: 'processing' } : c,
          ),
        );
      }, 220);

      // Switch to resolved fast reply at ~1050ms
      scheduleTimer(() => {
        const meta = arcAnimRef.current.get(connKey);
        if (meta) {
          meta.stage = 'resolved';
          meta.progress = 1;
          meta.startAt = null;
        }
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
        arcAnimRef.current.delete(connKey);
        picked.phase = 'walking';
        const restoreEl = crowdNodeRefs.current.get(picked.id);
        if (restoreEl) {
          restoreEl.style.visibility = 'visible';
        }
        setConnections((prev) => prev.filter((c) => !(c.slot === freeSlot && c.actorId === picked.id)));
      }, 3300);
    };

    const stopLoop = () => {
      if (!isRunning) return;
      isRunning = false;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const tick = (now: number) => {
      if (!shouldRun()) {
        stopLoop();
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      // Keep ALL crowd actors moving continuously in place (no React re-render per frame)
      const liveActors = actorsRef.current;
      if (liveActors) {
        for (let i = 0; i < liveActors.length; i++) {
          const a = liveActors[i];
          let nextX = a.xPct + a.dir * a.speedPct * dt;
          if (nextX > 108) nextX = -8;
          if (nextX < -8) nextX = 108;
          a.xPct = nextX;
        }
      }

      syncStageDom(now);

      if (now >= nextConnectAt) {
        spawnConnection();
        nextConnectAt = now + 1850;
      }

      if (shouldRun()) {
        raf = requestAnimationFrame(tick);
      } else {
        isRunning = false;
        raf = 0;
      }
    };

    const startLoop = () => {
      if (isRunning || !shouldRun()) return;
      isRunning = true;
      lastTs = performance.now();
      if (nextConnectAt < lastTs) {
        nextConnectAt = lastTs + 450;
      }
      raf = requestAnimationFrame(tick);
    };

    let io: IntersectionObserver | null = null;
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window && stageRef.current) {
      io = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          if (shouldRun()) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0 },
      );
      io.observe(stageRef.current);
    }

    const onVisibilityChange = () => {
      isDocVisible = !document.hidden;
      if (shouldRun()) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();
    return () => {
      cancelled = true;
      stopLoop();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      activeTimers.forEach((id) => window.clearTimeout(id));
      activeTimers.clear();
    };
  }, [interactions, isReducedMotion, syncConnectedVisibility, syncStageDom]);

  const connectedIds = new Set(connections.map((c) => c.actorId));
  const actorsById = actorsByIdRef.current;
  const isAnswering = connections.some((c) => c.stage === 'processing' || c.stage === 'resolved');

  // Dynamic viewport-responsive figure & head-ring sizing (uniform crowd scale + proportional upfront Seller)
  const { midImgH, sellerImgH } = heroFigureSizes(stageSize.w, stageSize.h);
  const ringSize = Math.round(midImgH * 0.3);
  const ringCenterFromTop = midImgH * 0.128;
  const ringTop = Math.round(ringCenterFromTop - ringSize / 2);
  const pillMarginBottom = Math.max(10, Math.abs(Math.min(0, ringTop)) + 8);

  return (
    <div className="relative mt-6 flex w-full flex-1 flex-col sm:mt-3">
      {/* Top TAKTIS Hub Emblem feeding the Seller & Buyers */}
      <div className="relative z-40 flex shrink-0 flex-col items-center px-4">
        <div
          id="hero-taktis-logo"
          ref={hubRef}
          className={`hero-taktis-logo${isAnswering ? ' is-answering' : ''}`}
          aria-hidden="true"
        >
          <img
            src="/workflow/prop-taktis-logo.svg"
            alt=""
            className="workflow-svg-img h-full w-full"
            aria-hidden="true"
          />
        </div>

        {/* Vertical conduit connecting TAKTIS Hub directly down to the standing Seller upfront */}
        <div className="mx-auto h-4 w-0.5 bg-accentBright/80" aria-hidden="true" />
      </div>

      {/* =====================================================================
          Depth Composition Stage (back -> front):
          1. data-hero-layer="background"       (z-0)
          2. data-hero-layer="crowds"           (z-10, 100% opaque, 3 lane blur groups)
          3. data-hero-layer="connected-buyers" (z-30, continuous walk, sharp moment, head-ring tracked)
          4. data-hero-layer="taktis-user"      (z-40, larger proportional upfront Seller)
         ===================================================================== */}
      <div ref={stageRef} className="hero-crowd-stage overflow-hidden" aria-hidden="true">
        {/* Layer 1: Hero Background */}
        <div
          data-hero-layer="background"
          className="crowd-hero-glow pointer-events-none absolute inset-0 z-0"
        />

        {/* Layer 2: Dense Walking Buyer Crowds (blur grouped on 3 lane containers, NEVER translucent) */}
        <div
          data-hero-layer="crowds"
          className="hero-crowd-track pointer-events-none absolute inset-0 z-10"
        >
          {(['far', 'mid', 'near'] as const).map((lane) => (
            <div
              key={lane}
              data-crowd-lane={lane}
              className={`pointer-events-none absolute inset-0 crowd-lane-${lane}`}
              style={{ zIndex: lane === 'far' ? 1 : lane === 'mid' ? 4 : 7 }}
            >
              {actorsByLane[lane].map((actor) => {
                const liveActor = actorsById.get(actor.id) ?? actor;
                const isElevated = connectedIds.has(actor.id);
                const px = (liveActor.xPct / 100) * stageSize.w;

                return (
                  <div
                    key={actor.id}
                    ref={(el) => {
                      if (el) crowdNodeRefs.current.set(actor.id, el);
                      else crowdNodeRefs.current.delete(actor.id);
                    }}
                    data-crowd-actor={actor.id}
                    className="hero-crowd-person"
                    style={{
                      bottom: `${actor.bottomPx}px`,
                      opacity: 1,
                      visibility: isElevated ? 'hidden' : 'visible',
                      transform: `translate3d(${px.toFixed(2)}px, 0, 0) translate3d(-50%, 0, 0) scale(${actor.scale})`,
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
                        className="peep-figure w-auto"
                        style={{
                          height: `${midImgH}px`,
                          opacity: 1,
                          transform: actor.dir < 0 ? 'scaleX(-1)' : undefined,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Layer 3: Connected Buyers (sharp unblurred characters while walking, tracked at head ring) */}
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

              const connKey = `${conn.slot}-${conn.actorId}`;
              const meta = arcAnimRef.current.get(connKey);
              const stage = meta ? meta.stage : conn.stage;
              const progress = meta ? meta.progress : conn.progress;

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

              const t = stage === 'resolved' ? 1 - (1 - progress) * 0.15 : progress;
              const inv = 1 - t;
              const dx = inv * inv * sx + 2 * inv * t * cx + t * t * bx;
              const dy = inv * inv * sy + 2 * inv * t * cy + t * t * by;

              return (
                <g key={connKey}>
                  <path
                    ref={(el) => {
                      if (el) arcPathRefs.current.set(connKey, el);
                      else arcPathRefs.current.delete(connKey);
                    }}
                    d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`}
                    fill="none"
                    stroke="var(--accent-bright)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <circle
                    ref={(el) => {
                      if (el) arcDotRefs.current.set(connKey, el);
                      else arcDotRefs.current.delete(connKey);
                    }}
                    cx={dx}
                    cy={dy}
                    r="4.5"
                    fill="var(--accent-bright)"
                    filter="url(#taktis-arc-glow)"
                    opacity={progress > 0 && progress < 1 ? 1 : 0.9}
                  />
                </g>
              );
            })}
          </svg>

          {/* Mobile (<640px): single centered non-clipping callout pill for the active connected buyer */}
          {connections[0] && (() => {
            const latest = connections[0];
            const isResolved = latest.stage === 'resolved';
            return (
              <div className="mobile-callout-wrap pointer-events-none absolute inset-x-3 top-2 z-[36] flex justify-center sm:hidden">
                <div
                  className={`surface-card mobile-callout-pill flex max-w-full items-center gap-2 shadow-elevated ${
                    isResolved ? 'is-resolved' : 'is-inbound'
                  }`}
                >
                  <span className="pill-reply-mobile truncate text-[11px] font-medium text-foreground">
                    {isResolved ? latest.interaction.resolvedReply : latest.interaction.buyerSignal}
                  </span>
                  {isResolved && (
                    <span className="pill-check">
                      <CheckIcon className="h-2.5 w-2.5" />
                    </span>
                  )}
                </div>
              </div>
            );
          })()}

          {connections.map((conn) => {
            const actor = actorsById.get(conn.actorId);
            if (!actor) return null;

            const connKey = `${conn.slot}-${conn.actorId}`;
            const px = (actor.xPct / 100) * stageSize.w;
            const isResolved = conn.stage === 'resolved';
            return (
              <div
                key={`buyer-node-${connKey}`}
                ref={(el) => {
                  if (el) connNodeRefs.current.set(connKey, el);
                  else connNodeRefs.current.delete(connKey);
                }}
                data-connected-buyer={conn.actorId}
                className="hero-crowd-person"
                style={{
                  bottom: `${actor.bottomPx}px`,
                  opacity: 1,
                  transform: `translate3d(${px.toFixed(2)}px, 0, 0) translate3d(-50%, 0, 0) scale(${conn.scale})`,
                  zIndex: 32,
                }}
              >
                {/* Floating Seller <-> Buyer status pill above buyer on sm+ viewports */}
                <div
                  ref={(el) => {
                    if (el) calloutRefs.current.set(connKey, el);
                    else calloutRefs.current.delete(connKey);
                  }}
                  className={`hidden justify-center sm:flex ${
                    actor.xPct < 50 ? '-translate-x-4' : 'translate-x-4'
                  }`}
                  style={{ marginBottom: `${pillMarginBottom}px` }}
                >
                  <div
                    className={`surface-card desktop-callout-pill flex items-center gap-1.5 whitespace-nowrap shadow-elevated ${
                      isResolved ? 'is-resolved' : 'is-inbound'
                    }`}
                  >
                    <span className="pill-reply-desktop max-w-[165px] truncate text-xs font-medium text-foreground lg:max-w-[195px]">
                      {isResolved ? conn.interaction.resolvedReply : conn.interaction.buyerSignal}
                    </span>
                    {isResolved && (
                      <span className="pill-check">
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
            <span className="font-mono text-[11px] font-medium text-foreground">{resolvedSellerBadge}</span>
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
