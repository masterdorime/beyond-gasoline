import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, RotateCcw } from 'lucide-react';

function RedoxDemo({ reducedMotion }) {
  const [phase, setPhase] = useState(reducedMotion ? 'done' : 'idle');
  const runTimer = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      setPhase('done');
      return undefined;
    }
    setPhase('idle');
    const start = window.setTimeout(() => setPhase('running'), 1000);
    const finish = window.setTimeout(() => setPhase('done'), 2900);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(finish);
      window.clearTimeout(runTimer.current);
    };
  }, [reducedMotion]);

  const handleRun = () => {
    window.clearTimeout(runTimer.current);
    if (reducedMotion) {
      setPhase('done');
      return;
    }
    setPhase('running');
    runTimer.current = window.setTimeout(() => setPhase('done'), 1900);
  };

  const statusLabel = phase === 'idle' ? 'SIAP' : phase === 'running' ? 'BERLANGSUNG' : 'SELESAI';

  return (
    <div className={`redox-demo is-${phase}`} aria-live="polite">
      <div className="redox-demo-head">
        <span className="redox-demo-label">SIMULASI TRANSFER ELEKTRON</span>
        <span className="redox-status">
          <i aria-hidden="true" />
          {statusLabel}
        </span>
      </div>

      <div className="redox-stage">
        <div className="redox-electrode">
          <span className="redox-role">OKSIDASI · ANODA</span>
          <div className="redox-species">{phase === 'done' ? 'Zn²⁺' : 'Zn'}</div>
          <span className="redox-caption">{phase === 'done' ? 'melepas 2e⁻' : 'logam seng'}</span>
        </div>

        <div className="redox-wire" aria-hidden="true">
          <span className="redox-wire-line" />
          {[0, 1].map((index) => (
            <span key={index} className="redox-electron" style={{ '--i': index }}>
              e⁻
            </span>
          ))}
          <span className="redox-wire-tag">2 e⁻ menuju katoda</span>
        </div>

        <div className="redox-electrode redox-electrode--right">
          <span className="redox-role">REDUKSI · KATODA</span>
          <div className="redox-species">{phase === 'done' ? 'Cu' : 'Cu²⁺'}</div>
          <span className="redox-caption">{phase === 'done' ? 'menerima 2e⁻' : 'ion tembaga(II)'}</span>
        </div>
      </div>

      <div className="redox-eq-grid">
        <div className={`redox-eq ${phase !== 'idle' ? 'is-live' : ''}`}>
          <span>ANODA · OKSIDASI</span>
          <code>Zn → Zn²⁺ + 2e⁻</code>
        </div>
        <div className={`redox-eq ${phase === 'done' ? 'is-live' : ''}`}>
          <span>KATODA · REDUKSI</span>
          <code>Cu²⁺ + 2e⁻ → Cu</code>
        </div>
      </div>

      <div className="redox-demo-foot">
        <code className="redox-overall">Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)</code>
        <button type="button" className="redox-run" onClick={handleRun} disabled={phase === 'running'}>
          <RotateCcw size="0.95em" strokeWidth={1.8} aria-hidden="true" />
          {phase === 'running' ? 'Berjalan…' : 'Ulangi'}
        </button>
      </div>
    </div>
  );
}

export function Slide05({ reducedMotion }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s5-kicker', '.s5-lead', '.s5-term', '.s5-note', '.s5-next-hint'], { autoAlpha: 0, y: 16 });
      gsap.set('.s5-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s5-demo', { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s5-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.12)
        .to('.s5-title-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.22)
        .to('.s5-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.7)
        .to('.s5-term', { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.12 }, 0.9)
        .to('.s5-note', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.15)
        .to('.s5-demo', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.55)
        .to('.s5-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.55);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-05 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s5-title"
    >
      <div className="s5-grid-bg" aria-hidden="true" />

      <div className="s5-left">
        <div className="kicker s5-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>06 / REDOKS</span>
        </div>

        <h1 id="s5-title" className="s5-title" aria-label="Redoks: elektron berpindah.">
          <span className="s5-title-mask">
            <span className="s5-title-line" aria-hidden="true">
              REDOKS:
            </span>
          </span>
          <span className="s5-title-mask">
            <span className="s5-title-line" aria-hidden="true">
              ELEKTRON
            </span>
          </span>
          <span className="s5-title-mask">
            <span className="s5-title-line" aria-hidden="true">
              BERPINDAH<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s5-lead">
          Oksidasi melepas elektron. Reduksi menangkap elektron. Ketika aliran itu diarahkan lewat rangkaian
          luar, elektron menjadi arus listrik.
        </p>

        <div className="s5-terms">
          <div className="s5-term">
            <span className="s5-term-label">OKSIDASI</span>
            <strong>LEPAS e⁻</strong>
            <code>Zn → Zn²⁺ + 2e⁻</code>
          </div>
          <div className="s5-term">
            <span className="s5-term-label">REDUKSI</span>
            <strong>TERIMA e⁻</strong>
            <code>Cu²⁺ + 2e⁻ → Cu</code>
          </div>
        </div>

        <div className="s5-note">
          <span className="s5-note-mark" aria-hidden="true" />
          <p>
            <strong>Anoda = oksidasi. Katoda = reduksi.</strong> Elektron tidak melewati elektrolit; ion
            bergerak di elektrolit untuk menyeimbangkan muatan.
          </p>
        </div>
      </div>

      <div className="s5-right s5-demo">
        <RedoxDemo reducedMotion={reducedMotion} />
      </div>

      <div className="slide-next-hint s5-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK SEL ELEKTROKIMIA</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
