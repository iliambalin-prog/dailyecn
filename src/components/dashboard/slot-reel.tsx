"use client";

import * as React from "react";
import { Volume2, VolumeX } from "lucide-react";

import type { EcnItem } from "@/lib/mock-items";
import { cn } from "@/lib/utils";

const ROW_HEIGHT = 180;
const VISIBLE_ROWS = 3;
const REEL_LENGTH = 42;
const TRAILING_ROWS = 4;
const DURATION_MS = 3800;
const SETTLE_MS = 550;

interface SlotReelProps {
  pool: EcnItem[];
  target: EcnItem;
  onComplete?: () => void;
  className?: string;
}

interface Reel {
  rows: EcnItem[];
  targetIndex: number;
}

function buildReel(pool: EcnItem[], target: EcnItem): Reel {
  const rows: EcnItem[] = [];
  for (let i = 0; i < REEL_LENGTH - 1; i++) {
    rows.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  const targetIndex = rows.length;
  rows.push(target);
  for (let i = 0; i < TRAILING_ROWS; i++) {
    rows.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  return { rows, targetIndex };
}

function playTick(ctx: AudioContext) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = 1200;
  gain.gain.value = 0.04;
  osc.connect(gain);
  gain.connect(ctx.destination);
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
  osc.start(now);
  osc.stop(now + 0.03);
}

function scheduleTicks(audioCtx: AudioContext, muted: () => boolean) {
  const tickCount = 26;
  const timeouts: ReturnType<typeof setTimeout>[] = [];
  for (let i = 1; i <= tickCount; i++) {
    const t = DURATION_MS * Math.pow(i / tickCount, 2.3);
    timeouts.push(
      setTimeout(() => {
        if (!muted()) playTick(audioCtx);
      }, t),
    );
  }
  return timeouts;
}

function SlotReel({ pool, target, onComplete, className }: SlotReelProps) {
  const [reel, setReel] = React.useState<Reel | null>(null);
  const [offset, setOffset] = React.useState(0);
  const [blur, setBlur] = React.useState(6);
  const [settled, setSettled] = React.useState(false);
  const [muted, setMuted] = React.useState(false);
  const mutedRef = React.useRef(muted);
  mutedRef.current = muted;

  // Built client-side only (Math.random) to avoid SSR/client hydration mismatch.
  React.useEffect(() => {
    setReel(buildReel(pool, target));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    if (!reel) return;

    const finalOffset = (reel.targetIndex - Math.floor(VISIBLE_ROWS / 2)) * ROW_HEIGHT;

    const raf = requestAnimationFrame(() => {
      setOffset(finalOffset);
      setBlur(0);
    });

    let audioCtx: AudioContext | undefined;
    let timeouts: ReturnType<typeof setTimeout>[] = [];
    try {
      audioCtx = new AudioContext();
      timeouts = scheduleTicks(audioCtx, () => mutedRef.current);
    } catch {
      // Web Audio unavailable — fail silently, animation still works.
    }

    const settleTimer = setTimeout(() => {
      setSettled(true);
    }, DURATION_MS + 150);

    const completeTimer = setTimeout(() => {
      onComplete?.();
    }, DURATION_MS + 150 + SETTLE_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settleTimer);
      clearTimeout(completeTimer);
      timeouts.forEach(clearTimeout);
      audioCtx?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reel]);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        aria-label={muted ? "Activer le son" : "Couper le son"}
        onClick={() => setMuted((m) => !m)}
        className="absolute -top-12 right-0 text-muted-foreground transition-colors hover:text-foreground"
      >
        {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
      </button>

      <div
        className="relative mx-auto overflow-hidden bg-background"
        style={{ height: ROW_HEIGHT * VISIBLE_ROWS, width: 560 }}
      >
        <div
          className="absolute inset-x-0 top-0"
          style={{
            transform: `translateY(${-offset}px)`,
            transition: `transform ${DURATION_MS}ms cubic-bezier(0.12, 0, 0.09, 1)`,
            filter: `blur(${blur}px)`,
            willChange: "transform, filter",
          }}
        >
          {reel?.rows.map((item, i) => {
            const isCenter = i === reel.targetIndex;
            return (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center"
                style={{
                  height: ROW_HEIGHT,
                  transition: `filter ${SETTLE_MS}ms ease, opacity ${SETTLE_MS}ms ease`,
                  filter: settled && !isCenter ? "blur(14px)" : undefined,
                  opacity: settled && !isCenter ? 0 : 1,
                }}
              >
                <p className="font-serif text-6xl font-bold text-foreground sm:text-7xl">
                  Item {item.number}
                </p>
                <p className="mt-2 text-xl text-muted-foreground">{item.title}</p>
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
      </div>
    </div>
  );
}

export { SlotReel };
