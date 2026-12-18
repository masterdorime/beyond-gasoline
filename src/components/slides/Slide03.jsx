import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Atom, Cog, Info, Zap } from 'lucide-react';
import { Slide3Scene } from '../scenes/Slide3Scene.jsx';

const FACTS = [
  {
    Icon: Atom,
    title: 'Pembawa energi',
    text: 'H₂ menyimpan energi kimia; produksinya membutuhkan energi.',
  },
  {
    Icon: Zap,
    title: 'Fuel cell',
    text: 'H₂ + O₂ → listrik, air, dan panas.',
  },
  {
    Icon: Cog,
    title: 'Motor listrik',
    text: 'Yang menggerakkan roda adalah motor listrik.',
  },
];

function FlowRow({ label, nodes, accentIndex = -1, accent = false }) {
  return (
    <div className={`s3-flow-row ${accent ? 'is-fcev' : ''}`}>
      <span className="s3-flow-label">{label}</span>
      <div className="s3-flow-steps">
        {nodes.map((node, index) => (
          <span key={`${node}-${index}`} className="s3-flow-part">
            <span className={`s3-flow-node ${index === accentIndex ? 'is-accent' : ''}`}>{node}</span>
            {index < nodes.length - 1 && (
              <ArrowRight className="s3-flow-arrow" size="0.86em" strokeWidth={1.6} aria-hidden="true" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Slide03({ reducedMotion }) {
  const rootRef = useRef(null);
  const sceneRef = useRef({ molecules: 0, reaction: 0, motor: 0 });
  const [stage, setStage] = useState(reducedMotion ? 4 : 0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (reducedMotion) {
      sceneRef.current.molecules = 1;
      sceneRef.current.reaction = 1;
      sceneRef.current.motor = 1;
      setStage(4);
      return undefined;
    }

    sceneRef.current.molecules = 0;
    sceneRef.current.reaction = 0;
    sceneRef.current.motor = 0;
    setStage(0);

    const ctx = gsap.context(() => {
      gsap.set(
        ['.s3-kicker', '.s3-lead', '.s3-flow', '.s3-fact', '.s3-note', '.s3-next-hint', '.s3-legend'],
        { autoAlpha: 0, y: 16 },
      );
      gsap.set('.s3-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s3-flow-row', { autoAlpha: 0, x: -18 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to(sceneRef.current, { molecules: 1, duration: 2.3, ease: 'power2.out' }, 0.15)
        .add(() => setStage(1), 0.75)
        .to('.s3-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.25)
        .to('.s3-title-line', { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' }, 0.4)
        .to('.s3-lead', { autoAlpha: 1, y: 0, duration: 0.65 }, 0.9)
        .to('.s3-flow', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.1)
        .to('.s3-flow-row', { autoAlpha: 1, x: 0, duration: 0.55, stagger: 0.12 }, 1.15)
        .to('.s3-fact', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, 1.55)
        .add(() => setStage(2), 1.65)
        .to(sceneRef.current, { reaction: 1, duration: 2.5, ease: 'power2.inOut' }, 1.65)
        .add(() => setStage(3), 3.35)
        .to(sceneRef.current, { motor: 1, duration: 2.7, ease: 'power2.inOut' }, 3.35)
        .to('.s3-legend', { autoAlpha: 1, y: 0, duration: 0.5 }, 3.6)
        .to('.s3-note', { autoAlpha: 1, y: 0, duration: 0.6 }, 4.0)
        .add(() => setStage(4), 6.0)
        .to('.s3-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 6.05);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-03 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s3-title"
    >
      <div className="s3-scene">
        <Slide3Scene animRef={sceneRef} reducedMotion={reducedMotion} stage={stage} />
      </div>
      <div className="s3-scrim" aria-hidden="true" />

      <div className="s3-copy">
        <div className="kicker s3-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>04 / ENERGY CARRIER</span>
        </div>

        <h1 id="s3-title" className="s3-title" aria-label="Why hydrogen?">
          <span className="s3-title-mask">
            <span className="s3-title-line" aria-hidden="true">
              WHY
            </span>
          </span>
          <span className="s3-title-mask">
            <span className="s3-title-line" aria-hidden="true">
              HYDROGEN<span className="red-dot">?</span>
            </span>
          </span>
        </h1>

        <p className="s3-lead">
          Hidrogen menyimpan energi dalam ikatan kimia. Fuel cell mengubahnya menjadi listrik melalui reaksi
          redoks — tanpa pembakaran.
        </p>

        <div className="s3-flow" aria-label="Perbandingan jalur energi BEV dan FCEV">
          <FlowRow label="BEV" nodes={['Baterai', 'Listrik', 'Motor listrik', 'Gerakan']} />
          <FlowRow
            label="FCEV"
            nodes={['Hidrogen', 'Fuel Cell', 'Listrik', 'Motor listrik', 'Gerakan']}
            accentIndex={1}
            accent
          />
        </div>

        <div className="s3-facts">
          {FACTS.map(({ Icon, title, text }) => (
            <div className="s3-fact" key={title}>
              <Icon size="1.15em" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="s3-note">
          <Info size="1em" strokeWidth={1.7} aria-hidden="true" />
          <p>
            <strong>Catatan ilmiah.</strong> Hidrogen bukan sumber energi primer. Ia harus diproduksi —
            misalnya lewat elektrolisis — lalu dikompresi dan didistribusikan. Semua tahap itu membutuhkan
            energi.
          </p>
        </div>
      </div>

      <div className="s3-legend" aria-hidden="true">
        <span className="s3-legend-item">
          <i className="s3-dot s3-dot--h" /> H₂ hidrogen
        </span>
        <span className="s3-legend-item">
          <i className="s3-dot s3-dot--o" /> O₂ oksigen
        </span>
        <span className="s3-legend-item">
          <i className="s3-dot s3-dot--h" /> H₂O + panas
        </span>
      </div>

      <div className="slide-next-hint s3-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK MASUK KE SAINS</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
