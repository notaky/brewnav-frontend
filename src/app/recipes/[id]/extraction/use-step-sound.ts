import { useEffect, useRef } from 'react';

export function useStepSound(index: number | undefined) {
  const audio = useRef<AudioContext | null>(null);
  const active = index !== undefined;

  useEffect(() => {
    if (!active) return;
    return () => {
      const context = audio.current;
      audio.current = null;
      if (context) void context.close().catch(() => {});
    };
  }, [active]);

  useEffect(() => {
    const context = audio.current;
    if (!index || context?.state !== 'running') return;

    const start = context.currentTime;
    const end = start + 0.25;
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.frequency.value = 880;
    // 音の始まりと終わりを滑らかにして、クリックノイズを抑える。
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.16, start + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.001, end);
    tone.connect(volume).connect(context.destination);
    tone.start(start);
    tone.stop(end);
  }, [index]);

  // ブラウザの自動再生制限に対応するため、開始・再開の操作時に呼ぶ。
  return function enableSound() {
    try {
      audio.current ??= new AudioContext();
      void audio.current.resume().catch(() => {});
    } catch {
      // 音声が利用できない端末でもタイマーは動かす。
    }
  };
}
