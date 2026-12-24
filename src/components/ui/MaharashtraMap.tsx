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
    for (let gx = 10; gx <= 88; gx += 4) {
      for (let gy = 18; gy <= 82; gy += 4) {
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span className="eyebrow-label" style={{ color: 'var(--color-slate-grey)' }}>
          Maharashtra Operational Reach
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 500, color: 'var(--color-accent-muted)' }}>
          SELECT PIN
        </span>
      </div>

      <div className="eco-map-layout">
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(260px, 32vw, 400px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            viewBox="8 16 84 68"
            preserveAspectRatio="xMidYMid meet"
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
          >
            {dots.map((pt, i) => (
              <circle key={i} cx={pt.x} cy={pt.y} r="0.82" fill="rgba(31, 62, 122, 0.22)" />
            ))}

            {MAHARASHTRA_NODES.filter((n) => !n.isHq).map((node) => (
              <line
                key={node.id}
                x1={42}
                y1={48}
                x2={node.x}
                y2={node.y}
                stroke="rgba(245, 130, 32, 0.72)"
                strokeWidth="0.6"
                strokeDasharray="1.6 1.6"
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
                    r={active ? 4.8 : 3.2}
                    fill={active ? 'rgba(245, 130, 32, 0.26)' : 'rgba(31, 62, 122, 0.14)'}
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={active ? 2.1 : 1.5}
                    fill={active ? '#F58220' : '#1F3E7A'}
                  />
                  <text
                    x={node.x}
                    y={node.y - 3.8}
                    textAnchor="middle"
                    fill={active ? '#E06F0F' : '#FFFFFF'}
                    fontSize="3.3"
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

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {MAHARASHTRA_NODES.map((node) => {
              const active = node.id === selected.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  style={{
                    padding: '0.45rem 0.8rem',
                    borderRadius: 'var(--radius-button)',
                    border: '1px solid',
                    borderColor: active ? 'var(--color-amber)' : 'var(--color-border)',
                    backgroundColor: active ? 'var(--color-amber)' : 'var(--color-surface-elevated)',
                    color: active ? 'var(--color-on-amber-text)' : 'var(--color-charcoal)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    fontWeight: 500,
                  }}
                >
                  {node.city === 'Chhatrapati Sambhajinagar' ? 'Chh. Sambhajinagar' : node.city}
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '1.1rem 1.2rem',
              borderRadius: '10px',
              backgroundColor: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
              <strong style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-brand-navy)' }}>{selected.city}</strong>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-accent-muted)', fontWeight: 500 }}>
                {selected.role}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', fontWeight: 400, color: 'var(--color-secondary-text)', lineHeight: 1.5 }}>
              {selected.highlights}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .eco-map-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.25rem, 2.5vw, 2.5rem);
          align-items: center;
        }
        @media (min-width: 900px) {
          .eco-map-layout {
            grid-template-columns: 1.45fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};
