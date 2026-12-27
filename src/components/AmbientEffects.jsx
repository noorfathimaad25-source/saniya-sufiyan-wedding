import React, { useMemo } from 'react';

export default function AmbientEffects() {
  const fireflies = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 23) % 88)}%`,
        top: `${8 + ((i * 19) % 84)}%`,
        size: `${3 + (i % 4)}px`,
        dur: `${9 + (i % 7) * 1.4}s`,
        delay: `${-(i * 1.3)}s`,
        dx: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 6)}px`,
        dy: `${-26 - (i % 4) * 12}px`,
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: `${5 + ((i * 13) % 90)}%`,
        size: `${8 + (i % 3) * 3}px`,
        dur: `${14 + (i % 5) * 2.5}s`,
        delay: `${-(i * 2.2)}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 14)}px`,
      })),
    []
  );

  return (
    <div className="ambient-layer" aria-hidden="true">
      {fireflies.map((f) => (
        <span
          key={`ff-${f.id}`}
          className="firefly"
          style={{
            left: f.left,
            top: f.top,
            width: f.size,
            height: f.size,
            '--dur': f.dur,
            '--delay': f.delay,
            '--dx': f.dx,
            '--dy': f.dy,
          }}
        />
      ))}
      {petals.map((p) => (
        <span
          key={`pt-${p.id}`}
          className="petal"
          style={{
            left: p.left,
            width: p.size,
            height: `calc(${p.size} * 1.35)`,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift': p.drift,
          }}
        />
      ))}
    </div>
  );
}
