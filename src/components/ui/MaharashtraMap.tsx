import React, { useMemo, useState } from 'react';
import { MAHARASHTRA_NODES } from '../../data/maharashtraMap';

export const MaharashtraMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('ahilyanagar');

  const selected = useMemo(
    () => MAHARASHTRA_NODES.find((n) => n.id === selectedId) ?? MAHARASHTRA_NODES[0],
    [selectedId]
  );

  const dots = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let gx = 10; gx <= 88; gx += 4.5) {
      for (let gy = 18; gy <= 82; gy += 4.5) {
        const inKonkanWest = gx >= 14 && gx <= 26 && gy >= 34 && gy <= 78;
        const inSahyadriCore = gx > 26 && gx <= 56 && gy >= 26 && gy <= 70;
        const inEastBelt = gx > 56 && gx <= 86 && gy >= 22 && gy <= 56;
        if (inKonkanWest || inSahyadriCore || inEastBelt) {
          pts.push({ x: gx, y: gy });
        }
      }
    }
    return pts;
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span className="eyebrow-label" style={{ color: 'var(--color-slate-grey)' }}>
          Maharashtra Operational Reach
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', fontWeight: 500, color: 'var(--color-accent-muted)' }}>
          SELECT PIN
        </span>
      </div>

      <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', maxHeight: 240, minHeight: 165 }}>
        <svg viewBox="0 0 100 92" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          {dots.map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r="0.65" fill="rgba(31, 62, 122, 0.16)" />
          ))}

          {MAHARASHTRA_NODES.filter((n) => !n.isHq).map((node) => (
            <line
              key={node.id}
              x1={42}
              y1={48}
              x2={node.x}
              y2={node.y}
              stroke="rgba(245, 130, 32, 0.65)"
              strokeWidth="0.5"
              strokeDasharray="1.5 1.5"
            />
          ))}

          {MAHARASHTRA_NODES.map((node) => {
            const active = node.id === selected.id;
            return (
              <g
                key={node.id}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 4.4 : 3}
                  fill={active ? 'rgba(245, 130, 32, 0.24)' : 'rgba(31, 62, 122, 0.12)'}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 1.9 : 1.4}
                  fill={active ? '#F58220' : '#1F3E7A'}
                />
                <text
                  x={node.x}
                  y={node.y - 3.6}
                  textAnchor="middle"
                  fill={active ? '#E06F0F' : '#1F3E7A'}
                  fontSize="3.2"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight={active ? 600 : 500}
                >
                  {node.city === 'Chhatrapati Sambhajinagar' ? 'Chh. Sambhajinagar' : node.city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        style={{
          padding: '0.85rem 1rem',
          borderRadius: '8px',
          backgroundColor: 'var(--color-secondary-background)',
          border: '1px solid var(--color-border)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
          <strong style={{ fontSize: '0.94rem', fontWeight: 500, color: 'var(--color-brand-navy)' }}>{selected.city}</strong>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-accent-muted)', fontWeight: 500 }}>
            {selected.role}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 400, color: 'var(--color-secondary-text)', lineHeight: 1.42 }}>
          {selected.highlights}
        </p>
      </div>
    </div>
  );
};
