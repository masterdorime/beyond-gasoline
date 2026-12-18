import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Pause, Play, RotateCcw, Undo2 } from 'lucide-react';
import { Slide4Scene } from '../scenes/Slide4Scene.jsx';

const STEPS = [
  {
    id: 'h2-in',
    label: 'H₂ masuk',
    title: 'H₂ memasuki anoda',
    desc: 'Gas hidrogen (H₂) dialirkan ke sisi anoda fuel cell.',
    part: 'anode',
    duration: 2000,
  },
  {
    id: 'oxidation',
    label: 'Oksidasi',
    title: 'Oksidasi hidrogen di anoda',
    desc: 'H₂ terurai menjadi proton (H⁺) dan elektron (e⁻): H₂ → 2H⁺ + 2e⁻. Anoda adalah elektroda negatif pada fuel cell.',
    part: 'anode',
    duration: 2500,
  },
  {
    id: 'protons',
    label: 'H⁺ lewat membran',
    title: 'Proton menembus membran PEM',
    desc: 'Membran penukar proton (PEM) selektif melewatkan H⁺ dari anoda ke katoda. Elektron tidak melewati membran.',
    part: 'membrane',
    duration: 2500,
  },
  {
    id: 'electrons',
    label: 'e⁻ lewat rangkaian',
    title: 'Elektron melalui rangkaian eksternal',
    desc: 'Elektron mengalir melalui rangkaian listrik eksternal dari anoda menuju katoda. Aliran elektron inilah arus listrik.',
    part: 'circuit',
    duration: 2800,
  },
  {
    id: 'current',
    label: 'Arus listrik',
    title: 'Arus listrik melakukan kerja',
    desc: 'Aliran elektron melalui beban eksternal — misalnya motor listrik — menghasilkan listrik yang dapat melakukan kerja.',
    part: 'circuit',
    duration: 2300,
  },
  {
    id: 'oxygen',
    label: 'O₂ + reduksi',
    title: 'Oksigen terreduksi di katoda',
    desc: 'O₂ masuk ke katoda dan bereaksi dengan H⁺ serta e⁻: ½O₂ + 2H⁺ + 2e⁻ → H₂O. Katoda adalah elektroda positif.',
    part: 'cathode',
    duration: 2700,
  },
  {
    id: 'water',
    label: 'H₂O terbentuk',
    title: 'Air dan panas terbentuk',
    desc: 'Reaksi keseluruhan: H₂ + ½O₂ → H₂O. Air dan panas keluar sebagai produk; tidak ada pembakaran.',
    part: 'cathode',
    duration: 3600,
  },
];

const CLOSING_DELAY = 3200;

const PART_LABELS = {
  anode: 'ANODA',
  membrane: 'MEMBRAN PEM',
  cathode: 'KATODA',
  circuit: 'RANGKAIAN e⁻',
};

export function Slide04({ reducedMotion }) {
  const rootRef = useRef(null);
  const [stage, setStage] = useState(reducedMotion ? STEPS.length - 1 : 0);
  const [focus, setFocus] = useState(null);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [closing, setClosing] = useState(false);

  const lastStage = STEPS.length - 1;
  const step = STEPS[Math.min(stage, lastStage)];
  const activePart = focus || step.part;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s4-kicker', '.s4-eq', '.s4-step-panel', '.s4-steps', '.s4-controls', '.s4-footnote'], {
        autoAlpha: 0,
        y: 16,
      });
      gsap.set('.s4-headline-line', { yPercent: 112, autoAlpha: 1 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s4-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.12)
        .to('.s4-headline-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.22)
        .to('.s4-eq', { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 }, 0.62)
        .to('.s4-step-panel', { autoAlpha: 1, y: 0, duration: 0.55 }, 0.85)
        .to('.s4-steps', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.0)
        .to('.s4-controls', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.15)
        .to('.s4-footnote', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.25);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Timed auto-play: one step at a time, then the closing card.
  const stepDuration = stage >= lastStage ? CLOSING_DELAY : step.duration;
  useEffect(() => {
    if (!playing || reducedMotion || closing) return undefined;
    const timeout = window.setTimeout(() => {
      if (stage < lastStage) {
        setStage((value) => Math.min(value + 1, lastStage));
      } else {
        setPlaying(false);
        setClosing(true);
      }
    }, stepDuration);
    return () => window.clearTimeout(timeout);
  }, [playing, reducedMotion, closing, stage, stepDuration, lastStage]);

  const selectStep = (index) => {
    if (index >= STEPS.length) {
      setFocus(null);
      setStage(lastStage);
      setPlaying(false);
      setClosing(true);
      return;
    }
    setFocus(null);
    setClosing(false);
    setPlaying(false);
    setStage(index);
  };

  const handleSelectPart = (part) => {
    setPlaying(false);
    setClosing(false);
    setFocus((current) => (current === part ? null : part));
  };

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (closing) {
      setClosing(false);
      setFocus(null);
      setStage(0);
      setPlaying(true);
      return;
    }
    if (stage >= lastStage) {
      setStage(0);
    }
    setFocus(null);
    setPlaying(true);
  };

  const handleReplay = () => {
    setClosing(false);
    setFocus(null);
    setStage(0);
    setPlaying(true);
  };

  const handleBackToDiagram = () => {
    setClosing(false);
    setFocus(null);
    setStage(lastStage);
    setPlaying(false);
  };

  const stepNumber = Math.min(stage, lastStage) + 1;

  return (
    <section
      ref={rootRef}
      className={`slide slide-04 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s4-title"
    >
      <div className="s4-scrim" aria-hidden="true" />

      <div className="s4-head">
        <div className="kicker s4-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>05 / THE SCIENCE · PEM FUEL CELL</span>
        </div>
        <h1 id="s4-title" className="s4-headline" aria-label="Bagaimana reaksi kimia dapat menghasilkan listrik?">
          <span className="s4-headline-mask">
            <span className="s4-headline-line" aria-hidden="true">
              BAGAIMANA REAKSI KIMIA
            </span>
          </span>
          <span className="s4-headline-mask">
            <span className="s4-headline-line" aria-hidden="true">
              DAPAT MENGHASILKAN LISTRIK<span className="red-dot">?</span>
            </span>
          </span>
        </h1>
      </div>

      <div className="s4-left">
        <div className="s4-equations" aria-label="Persamaan reaksi elektrokimia">
          <button
            type="button"
            className={`s4-eq ${activePart === 'anode' ? 'is-active' : ''}`}
            onClick={() => handleSelectPart('anode')}
            aria-pressed={activePart === 'anode'}
          >
            <span className="s4-eq-label">
              <i aria-hidden="true" />
              ANODA (−) · OKSIDASI HIDROGEN
            </span>
            <span className="s4-eq-formula">H₂ → 2H⁺ + 2e⁻</span>
          </button>

          <button
            type="button"
            className={`s4-eq ${activePart === 'cathode' ? 'is-active' : ''}`}
            onClick={() => handleSelectPart('cathode')}
            aria-pressed={activePart === 'cathode'}
          >
            <span className="s4-eq-label">
              <i aria-hidden="true" />
              KATODA (+) · REDUKSI OKSIGEN
            </span>
            <span className="s4-eq-formula">½O₂ + 2H⁺ + 2e⁻ → H₂O</span>
          </button>

          <div className="s4-eq s4-eq--overall">
            <span className="s4-eq-label">
              <i aria-hidden="true" />
              REAKSI KESELURUHAN
            </span>
            <span className="s4-eq-formula">H₂ + ½O₂ → H₂O</span>
          </div>
        </div>

        <div className="s4-step-panel" aria-live="polite">
          <div className="s4-step-meta">
            <span>
              LANGKAH {String(stepNumber).padStart(2, '0')} / 08
            </span>
            <span className="s4-step-focus">SOROTAN · {PART_LABELS[activePart]}</span>
          </div>
          <h2 className="s4-step-title">{step.title}</h2>
          <p className="s4-step-desc">{step.desc}</p>
        </div>

        <div className="s4-steps" role="group" aria-label="Urutan langkah reaksi PEM fuel cell">
          {STEPS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`s4-step-btn ${!closing && stage === index ? 'is-active' : ''} ${
                stage > index || closing ? 'is-done' : ''
              }`}
              onClick={() => selectStep(index)}
              aria-pressed={!closing && stage === index}
              title={`${String(index + 1).padStart(2, '0')} — ${item.title}`}
            >
              <span className="s4-step-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="s4-step-label">{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            className={`s4-step-btn s4-step-btn--closing ${closing ? 'is-active' : ''}`}
            onClick={() => selectStep(STEPS.length)}
            aria-pressed={closing}
            title="08 — INILAH ELEKTROKIMIA."
          >
            <span className="s4-step-num">08</span>
            <span className="s4-step-label">Penutup</span>
          </button>
        </div>

        <div className="s4-controls">
          <button
            type="button"
            className="s4-play"
            onClick={handleTogglePlay}
            aria-label={playing ? 'Jeda animasi reaksi' : 'Putar animasi reaksi'}
          >
            {playing ? <Pause size="1em" strokeWidth={1.8} aria-hidden="true" /> : <Play size="1em" strokeWidth={1.8} aria-hidden="true" />}
            <span>{playing ? 'Jeda' : 'Putar'}</span>
          </button>
          <div className="s4-timer" aria-hidden="true">
            <span
              key={`${stage}-${closing}`}
              className="s4-timer-fill"
              style={{
                animationDuration: `${stepDuration}ms`,
                animationPlayState: playing && !reducedMotion ? 'running' : 'paused',
              }}
            />
          </div>
          <span className="s4-control-hint">Klik langkah atau label diagram untuk menyorot bagian.</span>
        </div>
      </div>

      <div className="s4-visual">
        <Slide4Scene
          stage={Math.min(stage, lastStage)}
          focus={focus}
          reducedMotion={reducedMotion}
          onSelectPart={handleSelectPart}
        />
      </div>

      <div className="s4-footnote">
        <span>PEM = Proton Exchange Membrane</span>
        <span>Visual 3D: 2 H₂ + O₂ → 2 H₂O (setara dua kali persamaan keseluruhan)</span>
      </div>

      {closing && (
        <div className="s4-closing" role="dialog" aria-modal="true" aria-labelledby="s4-closing-title">
          <div className="s4-closing-top">
            <div className="kicker">
              <span className="kicker-mark" aria-hidden="true" />
              <span>PENUTUP PEMBUKA</span>
            </div>
            <span className="s4-closing-index">OPENING SEQUENCE / 04</span>
          </div>

          <div className="s4-closing-main">
            <h2 id="s4-closing-title" className="s4-closing-title">
              INILAH
              <br />
              ELEKTROKIMIA<span className="red-dot">.</span>
            </h2>

            <div className="s4-next-chapter">
              <span className="s4-next-label">BERIKUTNYA</span>
              <strong>MEMAHAMI ELEKTROKIMIA</strong>
              <p>REAKSI REDOKS, SEL ELEKTROKIMIA, DAN KONVERSI ENERGI.</p>
            </div>
          </div>

          <div className="s4-closing-actions">
            <button type="button" className="s4-btn s4-btn--primary" onClick={handleReplay} autoFocus>
              <RotateCcw size="1em" strokeWidth={1.8} aria-hidden="true" />
              Putar ulang reaksi
            </button>
            <button type="button" className="s4-btn" onClick={handleBackToDiagram}>
              <Undo2 size="1em" strokeWidth={1.8} aria-hidden="true" />
              Kembali ke diagram
            </button>
            <span className="s4-closing-note">
              Anoda: oksidasi · Katoda: reduksi · Proton lewat PEM · Elektron lewat rangkaian eksternal
            </span>
            <ArrowRight className="s4-closing-arrow" size="1.2em" strokeWidth={1.6} aria-hidden="true" />
          </div>
        </div>
      )}
    </section>
  );
}


