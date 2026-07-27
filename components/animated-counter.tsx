'use client';

import { useEffect, useState } from 'react';

export function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    let raf = 0;

    const tick = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      start = Math.floor(progress * value);
      setDisplay(start);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
      <div className="font-display text-4xl font-bold text-white">{display}{suffix}</div>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </div>
  );
}
