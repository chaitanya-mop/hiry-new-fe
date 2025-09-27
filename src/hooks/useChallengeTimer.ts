import { useEffect, useRef, useState } from 'react';

export type TimerState = { elapsedSec: number; remainingSec: number; running: boolean; };

export function useChallengeTimer(timeLimitSec: number, key: string) {
  const [state, setState] = useState<TimerState>(() => {
    const saved = sessionStorage.getItem(`timer:${key}`);
    return saved ? JSON.parse(saved) : { elapsedSec: 0, remainingSec: timeLimitSec, running: false };
  });
  const raf = useRef<number | null>(null);
  const startTs = useRef<number | null>(null);

  const tick = (ts: number) => {
    if (startTs.current == null) startTs.current = ts;
    const delta = Math.floor((ts - startTs.current) / 1000);
    const elapsed = state.elapsedSec + delta;
    const remaining = Math.max(0, timeLimitSec - elapsed);
    const running = remaining > 0;
    const next = { elapsedSec: elapsed, remainingSec: remaining, running };
    setState(next);
    sessionStorage.setItem(`timer:${key}`, JSON.stringify(next));
    if (running) raf.current = requestAnimationFrame(tick);
  };

  const start = () => {
    if (state.running) return;
    setState(s => ({ ...s, running: true }));
    startTs.current = null;
    raf.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    startTs.current = null;
    const next = { elapsedSec: 0, remainingSec: timeLimitSec, running: false };
    setState(next);
    sessionStorage.setItem(`timer:${key}`, JSON.stringify(next));
  };

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);
  return { state, start, reset };
}