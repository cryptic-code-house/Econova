import React, { useMemo, useState } from 'react';
import { MAHARASHTRA_DOTS, MAHARASHTRA_NODES } from '../../data/maharashtraMap';

export const MaharashtraMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('ahilyanagar');

  const selected = useMemo(
    () => MAHARASHTRA_NODES.find((n) => n.id === selectedId) ?? MAHARASHTRA_NODES[0],
    [selectedId]
  );

  const hq = useMemo(
    () => MAHARASHTRA_NODES.find((n) => n.isHq) ?? MAHARASHTRA_NODES[0],
    []
  );

  return (
    <div className="eco-map-layout">
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 'clamp(280px, 34vw, 420px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          viewBox="0 0 100 83"
          preserveAspectRatio="xMidYMid meet"
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
          role="img"
          aria-label="Maharashtra operational reach map showing Ahilyanagar, Pune, Nashik, and Chhatrapati Sambhajinagar"
        >
          {MAHARASHTRA_DOTS.map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r="0.52" fill="rgba(31, 62, 122, 0.42)" />
          ))}

          {MAHARASHTRA_NODES.filter((n) => !n.isHq).map((node) => (
            <line
              key={node.id}
              x1={hq.x}
              y1={hq.y}
              x2={node.x}
              y2={node.y}
              stroke="rgba(245, 130, 32, 0.78)"
              strokeWidth="0.48"
              strokeDasharray="1.2 1.2"
            />
          ))}

          {MAHARASHTRA_NODES.map((node) => {
            const active = node.id === selected.id;
            const labelOffsetY =
              node.id === 'pune'
                ? 5.0
                : node.id === 'ahilyanagar'
                  ? 2.8
                  : node.id === 'sambhajinagar'
                    ? -3.0
                    : -3.2;
            const labelOffsetX =
              node.id === 'sambhajinagar'
                ? 2.2
                : node.id === 'ahilyanagar'
                  ? 3.2
                  : node.id === 'nashik'
                    ? -1.5
                    : 0;
            const textAnchor =
              node.id === 'sambhajinagar' || node.id === 'ahilyanagar'
                ? 'start'
                : node.id === 'nashik'
                  ? 'end'
                  : 'middle';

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
                  r={active ? 3.8 : 2.5}
                  fill={active ? 'rgba(245, 130, 32, 0.26)' : 'rgba(31, 62, 122, 0.16)'}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 1.65 : 1.2}
                  fill={active ? '#F58220' : '#1F3E7A'}
                />
                <text
                  x={node.x + labelOffsetX}
                  y={node.y + labelOffsetY}
                  textAnchor={textAnchor}
                  fill={active ? '#F58220' : '#FFFFFF'}
                  fontSize="2.8"
                  fontFamily="Inter, system-ui, sans-serif"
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
                  padding: '0.45rem 0.85rem',
                  borderRadius: 'var(--radius-button)',
                  border: '1px solid',
                  borderColor: active ? 'var(--color-amber)' : 'var(--color-border)',
                  backgroundColor: active ? 'var(--color-amber)' : 'var(--color-surface-elevated)',
                  color: active ? 'var(--color-on-amber-text)' : 'var(--color-charcoal)',
                  fontSize: '0.78rem',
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
            <span style={{ fontSize: '0.78rem', color: 'var(--color-accent-muted)', fontWeight: 500 }}>
              {selected.role}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', fontWeight: 400, color: 'var(--color-secondary-text)', lineHeight: 1.5 }}>
            {selected.highlights}
          </p>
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
