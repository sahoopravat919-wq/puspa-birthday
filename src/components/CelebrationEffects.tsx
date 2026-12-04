import { useEffect, useState } from 'react';

export interface HeartBurstParticle {
  id: number;
  left: number;
  size: number;
  tx: number;
  ty: number;
  rot: number;
}

interface CelebrationEffectsProps {
  burstTick: number;
}

export function CelebrationEffects({ burstTick }: CelebrationEffectsProps) {
  const [particles, setParticles] = useState<HeartBurstParticle[]>([]);

  useEffect(() => {
    if (burstTick === 0) return;

    const batch: HeartBurstParticle[] = Array.from({ length: 20 }, (_, index) => ({
      id: Date.now() + index + Math.random(),
      left: Math.random() * 92 + 4,
      size: Math.floor(Math.random() * 18 + 16),
      tx: (Math.random() - 0.5) * 140,
      ty: -(Math.random() * 280 + 180),
      rot: Math.random() * 260 - 130,
    }));

    setParticles((prev) => [...prev, ...batch]);

    const timer = window.setTimeout(() => {
      const ids = new Set(batch.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1700);

    return () => window.clearTimeout(timer);
  }, [burstTick]);

  if (particles.length === 0) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[100] overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="material-symbols-outlined material-fill fixed bottom-12 text-primary burst-heart select-none"
          style={
            {
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
              '--rot': `${p.rot}deg`,
            } as React.CSSProperties
          }
        >
          favorite
        </span>
      ))}
    </div>
  );
}
