import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { Slide1Scene } from '../scenes/Slide1Scene.jsx';

export function Slide01({ reducedMotion }) {
  const rootRef = useRef(null);
  const sceneRef = useRef({ intro: 0, grid: 0, battery: 0 });
  const [stage, setStage] = useState(reducedMotion ? 4 : 0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (reducedMotion) {
      sceneRef.current.intro = 1;
      sceneRef.current.grid = 1;
      sceneRef.current.battery = 1;
      setStage(4);
      return undefined;
    }

    sceneRef.current.intro = 0;
    sceneRef.current.grid = 0;
    sceneRef.current.battery = 0;
    setStage(0);

    const ctx = gsap.context(() => {
      gsap.set('.s1-black', { autoAlpha: 1 });
      gsap.set(['.s1-kicker', '.s1-sub', '.s1-meta', '.s1-next-hint'], { autoAlpha: 0, y: 18 });
      gsap.set('.s1-title-line', { yPercent: 112, autoAlpha: 1 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to(sceneRef.current, { intro: 1, duration: 2.6, ease: 'power2.inOut' }, 0.12)
        .to('.s1-black', { autoAlpha: 0, duration: 1.9, ease: 'power2.inOut' }, 0.12)
        .add(() => setStage(1), 0.9)
        .to('.s1-kicker', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.15)
        .to('.s1-title-line', { yPercent: 0, duration: 0.95, stagger: 0.13, ease: 'power4.out' }, 1.35)
        .to('.s1-sub', { autoAlpha: 1, y: 0, duration: 0.65 }, 1.95)
        .to('.s1-meta', { autoAlpha: 1, y: 0, duration: 0.6 }, 2.2)
        .add(() => setStage(2), 2.5)
        .to(sceneRef.current, { grid: 1, duration: 1.4, ease: 'power2.out' }, 2.5)
        .add(() => setStage(3), 3.05)
        .to(sceneRef.current, { battery: 1, duration: 1.5, ease: 'power2.out' }, 3.05)
        .add(() => setStage(4), 4.7)
        .to('.s1-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 5.05);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-01 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s1-title"
    >
      <div className="s1-scene">
        <Slide1Scene animRef={sceneRef} stage={stage} reducedMotion={reducedMotion} />
      </div>
      <div className="s1-scrim" aria-hidden="true" />

      <div className="s1-copy">
        <div className="kicker s1-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>01 / THE GLOBAL EV RACE</span>
        </div>

        <h1 id="s1-title" className="s1-title" aria-label="The world is going electric.">
          <span className="s1-title-mask">
            <span className="s1-title-line" aria-hidden="true">
              THE WORLD
            </span>
          </span>
          <span className="s1-title-mask">
            <span className="s1-title-line" aria-hidden="true">
              IS GOING
            </span>
          </span>
          <span className="s1-title-mask">
            <span className="s1-title-line" aria-hidden="true">
              ELECTRIC<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s1-sub">
          Industri otomotif dunia sedang berlomba mendefinisikan ulang masa depan transportasi.
        </p>

        <div className="s1-meta">
          <span className="s1-meta-item">
            <span className="s1-meta-line" aria-hidden="true" />
            BATERAI · CHARGING · GIGAFACTORY
          </span>
          <span className="s1-meta-item s1-meta-right">OPENING SEQUENCE / 01</span>
        </div>
      </div>

      <div className="s1-black" aria-hidden="true" />

      <div className="slide-next-hint s1-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK MELANJUTKAN</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
