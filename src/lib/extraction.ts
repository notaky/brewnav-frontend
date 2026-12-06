export type Clock = { elapsed: number; lastTick: number | null };

// 更新間隔が伸びても実時間に追いつき、停止中の時間だけを除外する。
export function advance(clock: Clock, now: number): Clock {
  if (clock.lastTick === null) return clock;
  return { elapsed: clock.elapsed + now - clock.lastTick, lastTick: now };
}

export function toggle(clock: Clock, now: number): Clock {
  return clock.lastTick === null
    ? { ...clock, lastTick: now }
    : { ...advance(clock, now), lastTick: null };
}

export function currentStep(steps: { duration: number }[], elapsedMs: number) {
  let seconds = elapsedMs / 1000;
  for (const [index, step] of steps.entries()) {
    if (seconds < step.duration) return { index, seconds };
    seconds -= step.duration;
  }
  return null;
}

export function formatTime(seconds: number) {
  const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');
  return `${pad(seconds / 60)}:${pad(seconds % 60)}`;
}
