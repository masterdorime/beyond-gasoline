import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, BatteryCharging, BatteryFull, Fuel, PlugZap } from 'lucide-react';
import { Slide2Scene } from '../scenes/Slide2Scene.jsx';

const PATHWAYS = [
  {
    code: 'HEV',
    name: 'Hybrid Electric Vehicle',
    desc: 'Kendaraan listrik hibrida: motor listrik membantu mesin.',
    Icon: BatteryCharging,
  },
  {
    code: 'PHEV',
    name: 'Plug-in Hybrid Electric Vehicle',
    desc: 'Hibrida yang dapat diisi daya dari luar.',
    Icon: PlugZap,
  },
  {
    code: 'BEV',
    name: 'Battery Electric Vehicle',
    desc: 'Listrik sepenuhnya dari baterai yang diisi dari grid.',
    Icon: BatteryFull,
  },
  {
    code: 'FCEV',
    name: 'Fuel Cell Electric Vehicle',
    desc: 'Listrik dari fuel cell hidrogen; motor listrik menggerakkan roda.',
    Icon: Fuel,
    highlight: true,
    tag: 'SOROTAN',
  },
];

export function Slide02({ reducedMotion }) {
  const rootRef = useRef(null);
  const sceneRef = useRef({ intro: 0, focus: 0 });
  const cutawayRef = useRef(0);
  const [stage, setStage] = useState(reducedMotion ? 4 : 0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (reducedMotion) {
      sceneRef.current.intro = 1;
      sceneRef.current.focus = 1;
      cutawayRef.current = 1;
      setStage(4);
      return undefined;
    }

    sceneRef.current.intro = 0;
    sceneRef.current.focus = 0;
    cutawayRef.current = 0;
    setStage(0);

    const ctx = gsap.context(() => {
      gsap.set('.s2-black', { autoAlpha: 1 });
      gsap.set(
        ['.s2-kicker', '.s2-lead', '.s2-ledger-head', '.s2-next-hint', '.s2-mirai-tag', '.s2-focus-caption'],
        { autoAlpha: 0, y: 16 },
      );
      gsap.set('.s2-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s2-path-row', { autoAlpha: 0, x: -24 });
      gsap.set('.s2-row-fcev .s2-row-bg', { autoAlpha: 0 });
      gsap.set('.s2-row-fcev .s2-row-tag', { autoAlpha: 0, x: -8 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to(sceneRef.current, { intro: 1, duration: 2.4, ease: 'power2.inOut' }, 0.1)
        .to('.s2-black', { autoAlpha: 0, duration: 1.7, ease: 'power2.inOut' }, 0.1)
        .add(() => setStage(1), 0.9)
        .to('.s2-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.15)
        .to('.s2-title-line', { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' }, 1.3)
        .to('.s2-lead', { autoAlpha: 1, y: 0, duration: 0.65 }, 1.9)
        .to('.s2-ledger-head', { autoAlpha: 1, y: 0, duration: 0.5 }, 2.15)
        .to('.s2-path-row', { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.11 }, 2.3)
        .to('.s2-mirai-tag', { autoAlpha: 1, y: 0, duration: 0.5 }, 2.4)
        .add(() => setStage(2), 2.9)
        .to('.s2-row-fcev .s2-row-bg', { autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, 3.0)
        .to('.s2-row-fcev .s2-row-tag', { autoAlpha: 1, x: 0, duration: 0.45 }, 3.1)
        .add(() => setStage(3), 3.7)
        .to(sceneRef.current, { focus: 1, duration: 3.2, ease: 'power2.inOut' }, 3.7)
        .to('.s2-focus-caption', { autoAlpha: 1, y: 0, duration: 0.7 }, 5.0)
        .add(() => setStage(4), 6.95)
        .to('.s2-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 7.05);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-02 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s2-title"
    >
      <div className="s2-scene">
        <Slide2Scene
          animRef={sceneRef}
          cutawayRef={cutawayRef}
          stage={stage}
          reducedMotion={reducedMotion}
        />
      </div>
      <div className="s2-scrim" aria-hidden="true" />

      <div className="s2-copy">
        <div className="kicker s2-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>03 / MULTI-PATHWAY</span>
        </div>

        <h1 id="s2-title" className="s2-title" aria-label="But Toyota chose another path.">
          <span className="s2-title-mask">
            <span className="s2-title-line" aria-hidden="true">
              BUT TOYOTA
            </span>
          </span>
          <span className="s2-title-mask">
            <span className="s2-title-line" aria-hidden="true">
              CHOSE ANOTHER
            </span>
          </span>
          <span className="s2-title-mask">
            <span className="s2-title-line" aria-hidden="true">
              PATH<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s2-lead">Toyota tidak bergantung pada satu teknologi elektrifikasi.</p>

        <div className="s2-ledger" aria-label="Empat jalur elektrifikasi Toyota">
          <div className="s2-ledger-head s2-ledger-head">
            <span>EMPAT JALUR ELEKTRIFIKASI</span>
            <span>TOYOTA MULTI-PATHWAY</span>
          </div>

          {PATHWAYS.map(({ code, name, desc, Icon, highlight, tag }) => (
            <div key={code} className={`s2-row s2-path-row ${highlight ? 's2-row-fcev' : ''}`}>
              {highlight && <div className="s2-row-bg" aria-hidden="true" />}
              <div className="s2-row-code">
                <Icon size="1.15em" strokeWidth={1.6} aria-hidden="true" />
                <span>{code}</span>
              </div>
              <div className="s2-row-text">
                <strong>{name}</strong>
                <span>{desc}</span>
              </div>
              {highlight && <span className="s2-row-tag">{tag}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="s2-mirai-tag">
        <span className="s2-mirai-line" aria-hidden="true" />
        <span>TOYOTA MIRAI</span>
        <span className="s2-mirai-muted">/ FCEV</span>
      </div>

      <div className="s2-focus-caption">
        <span className="s2-focus-kicker">FCEV · FUEL CELL ELECTRIC VEHICLE</span>
        <p>Hidrogen disimpan di tangki. Fuel cell menghasilkan listrik. Motor listrik menggerakkan roda.</p>
      </div>

      <div className="s2-black" aria-hidden="true" />

      <div className="slide-next-hint s2-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK MELANJUTKAN</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
