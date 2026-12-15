import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EyebrowLabel } from '../ui/EyebrowLabel';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  'We engineer industrial, commercial, and residential solar infrastructure across Maharashtra—combining structural precision, Tier-1 procurement, and dependable long-term support.';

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
          <EyebrowLabel dotColor="#000000">Engineering Philosophy</EyebrowLabel>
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
      </div>
    </section>
  );
};
