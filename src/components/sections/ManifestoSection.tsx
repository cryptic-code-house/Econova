import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import { BRAND } from '../../data/brand';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT = BRAND.whoWeAre;

interface ManifestoSectionProps {
  reducedMotion: boolean;
}

export const ManifestoSection: React.FC<ManifestoSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const words = STATEMENT.split(' ');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manifesto-word',
        { color: '#9E4E0B', opacity: 0.55 },
        {
          color: '#000000',
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 72%',
            end: 'bottom 58%',
            scrub: 0.45,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-nav-surface="accent"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-accent)',
        color: '#000000',
        paddingBlock: 'clamp(5.5rem, 15vw, 13rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: '2rem' }}>
          <EyebrowLabel dotColor="#000000">Who We Are</EyebrowLabel>
        </div>

        <p
          style={{
            fontSize: 'var(--text-manifesto)',
            fontWeight: 300,
            lineHeight: 1.167,
            letterSpacing: '-0.04em',
            margin: 0,
            maxWidth: '1080px',
          }}
        >
          {words.map((word, idx) => (
            <span
              key={idx}
              className="manifesto-word"
              style={{
                display: 'inline-block',
                marginRight: '0.26em',
                color: reducedMotion ? '#000000' : '#9E4E0B',
                opacity: reducedMotion ? 1 : 0.55,
              }}
            >
              {word}
            </span>
          ))}
        </p>

        <div
          style={{
            marginTop: 'clamp(2.5rem, 5vw, 4rem)',
            paddingTop: 'clamp(1.75rem, 3vw, 2.5rem)',
            borderTop: '1px solid rgba(0, 0, 0, 0.2)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'clamp(1.25rem, 2.5vw, 2.25rem)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem', opacity: 0.78 }}>
              Approach · {BRAND.approach.title}
            </div>
            <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 400, lineHeight: 1.48, color: '#000000' }}>
              {BRAND.approach.description}
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem', opacity: 0.78 }}>
              Our Mission
            </div>
            <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 400, lineHeight: 1.48, color: '#000000' }}>
              {BRAND.mission}
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem', opacity: 0.78 }}>
              Our Vision
            </div>
            <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 400, lineHeight: 1.48, color: '#000000' }}>
              {BRAND.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
