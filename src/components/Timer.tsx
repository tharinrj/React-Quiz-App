import { useEffect, useState } from 'react';

type TimerProps = {
  durationSeconds: number;
  resetKey?: unknown;
  onExpire: () => void;
  onTick?: (secondsLeft: number) => void;
  showUI?: boolean;
  className?: string;
};

export default function Timer({
  durationSeconds,
  resetKey,
  onExpire,
  onTick,
  showUI = true,
  className,
}: TimerProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(durationSeconds);

  useEffect(() => {
    setSecondsLeft(durationSeconds);

    const timeoutId = window.setTimeout(() => {
      onExpire();
    }, durationSeconds * 1000);

    const intervalId = window.setInterval(() => {
      setSecondsLeft((s) => {
        const next = Math.max(0, s - 1);
        onTick?.(next);
        return next;
      });
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
    // reset when resetKey or durationSeconds changes
  }, [resetKey, durationSeconds, onExpire, onTick]);

  if (!showUI) return null;

  return (
    <div className={className}>
      <div className="mt-2 h-2 bg-white/5 rounded overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-[width] duration-200"
          style={{ width: `${(secondsLeft / durationSeconds) * 100}%` }}
        />
      </div>
      <div className="text-xs text-gray-400 mt-1">Time left: {secondsLeft}s</div>
    </div>
  );
}
