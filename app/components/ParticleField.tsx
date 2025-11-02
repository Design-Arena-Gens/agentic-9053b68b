"use client";

import { useMemo } from "react";

export function ParticleField({ count = 35 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        id: idx,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 6
      })),
    [count]
  );

  return (
    <div className="particle-layer">
      {particles.map((particle) => (
        <span
          key={particle.id}
          style={{
            left: `${particle.left}%`,
            bottom: "-10vh",
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}
    </div>
  );
}
