import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, PlugZap, Zap } from 'lucide-react';

const MODES = {
  galvani: {
    tab: 'SEL GALVANI / FUEL CELL',
    tabSub: 'kimia → listrik',
    spontaneous: 'SPONTAN',
    anodeSign: '−',
    cathodeSign: '+',
    device: 'BEBAN / MOTOR',
    energyIn: 'KIMIA',
    energyOut: 'LISTRIK',
    note: 'Reaksi redoks berlangsung spontan dan menghasilkan listrik. Fuel cell serta baterai saat discharge bekerja dengan prinsip ini.',
  },
  elektrolisis: {
    tab: 'SEL ELEKTROLISIS',
    tabSub: 'listrik → kimia',
    spontaneous: 'DIPAKSA',
    anodeSign: '+',
    cathodeSign: '−',
    device: 'SUMBER LISTRIK',
    energyIn: 'LISTRIK',
    energyOut: 'KIMIA',
    note: 'Sumber listrik eksternal memaksa reaksi yang tidak spontan berlangsung. Elektrolisis air dan pengisian baterai bekerja dengan prinsip ini.',
  },
};

export function Slide06({ reducedMotion }) {
  const rootRef = useRef(null);
  const [mode, setMode] = useState('galvani');
  const config = MODES[mode];
  const DeviceIcon = mode === 'galvani' ? Zap : PlugZap;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s6-kicker', '.s6-lead', '.s6-invariant', '.s6-footnote', '.s6-next-hint'], {
        autoAlpha: 0,
        y: 16,
      });
      gsap.set('.s6-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s6-demo', { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s6-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s6-title-line', { yPercent: 0, duration: 0.85, stagger: 0.12, ease: 'power4.out' }, 0.2)
        .to('.s6-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.7)
        .to('.s6-invariant', { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.12 }, 0.9)
        .to('.s6-footnote', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.15)
        .to('.s6-demo', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.5)
        .to('.s6-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.55);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-06 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s6-title"
    >
      <div className="s6-grid-bg" aria-hidden="true" />

      <div className="s6-left">
        <div className="kicker s6-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>07 / SEL ELEKTROKIMIA</span>
        </div>

        <h1 id="s6-title" className="s6-title" aria-label="Satu prinsip, dua arah.">
          <span className="s6-title-mask">
            <span className="s6-title-line" aria-hidden="true">
              SATU PRINSIP.
            </span>
          </span>
          <span className="s6-title-mask">
            <span className="s6-title-line" aria-hidden="true">
              DUA ARAH<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s6-lead">
          Sel galvani dan fuel cell mengubah energi kimia menjadi listrik. Sel elektrolisis memakai listrik
          untuk memaksa reaksi berjalan ke arah sebaliknya.
        </p>

        <div className="s6-invariants" aria-label="Invarian reaksi elektrokimia">
          <div className="s6-invariant">
            <span className="s6-inv-name">ANODA</span>
            <ArrowRight size="0.9em" strokeWidth={1.6} aria-hidden="true" />
            <strong>OKSIDASI</strong>
            <em>lepas e⁻</em>
          </div>
          <div className="s6-invariant">
            <span className="s6-inv-name">KATODA</span>
            <ArrowRight size="0.9em" strokeWidth={1.6} aria-hidden="true" />
            <strong>REDUKSI</strong>
            <em>terima e⁻</em>
          </div>
        </div>

        <div className="s6-footnote">
          <span className="s6-footnote-mark" aria-hidden="true" />
          <p>
            <strong>Tanda elektroda berubah; peran reaksi tidak.</strong> Elektron selalu mengalir dari
            anoda ke katoda melalui rangkaian luar.
          </p>
        </div>
      </div>

      <div className="s6-right s6-demo">
        <div className="cell-demo">
          <div className="cell-demo-head">
            <span className="cell-demo-label">DIAGRAM SEL ELEKTROKIMIA</span>
            <span className="cell-demo-state">
              <i aria-hidden="true" />
              {config.spontaneous}
            </span>
          </div>

          <div className="cell-tabs" role="group" aria-label="Pilih jenis sel elektrokimia">
            {Object.entries(MODES).map(([key, item]) => {
              const Icon = key === 'galvani' ? Zap : PlugZap;
              return (
                <button
                  key={key}
                  type="button"
                  className={`cell-tab ${mode === key ? 'is-active' : ''}`}
                  onClick={() => setMode(key)}
                  aria-pressed={mode === key}
                >
                  <Icon size="1.05em" strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <strong>{item.tab}</strong>
                    <small>{item.tabSub}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={`cell-stage cell-stage--${mode}`}>
            <div className="cell-wire" aria-hidden="true">
              <span className="cell-wire-line" />
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <span key={index} className="cell-electron" style={{ '--i': index }}>
                  e⁻
                </span>
              ))}
              <span className="cell-wire-label">e⁻ →</span>
              <span className="cell-device">
                <DeviceIcon size="1em" strokeWidth={1.7} aria-hidden="true" />
                {config.device}
              </span>
            </div>

            <div className="cell-body">
              <div className="cell-electrode">
                <div className="cell-e-head">
                  <span>ANODA</span>
                  <strong>{config.anodeSign}</strong>
                </div>
                <div className="cell-e-main">OKSIDASI</div>
                <span className="cell-e-sub">kehilangan e⁻</span>
              </div>

              <div className="cell-bath">
                <span>ELEKTROLIT</span>
                <i aria-hidden="true">ion</i>
                <small>menyeimbangkan muatan</small>
              </div>

              <div className="cell-electrode cell-electrode--cathode">
                <div className="cell-e-head">
                  <span>KATODA</span>
                  <strong>{config.cathodeSign}</strong>
                </div>
                <div className="cell-e-main">REDUKSI</div>
                <span className="cell-e-sub">menerima e⁻</span>
              </div>
            </div>

            <div className="cell-conversion">
              <div className="cell-conv-item">
                <span>ENERGI MASUK</span>
                <strong>{config.energyIn}</strong>
              </div>
              <ArrowRight size="1.05em" strokeWidth={1.6} aria-hidden="true" />
              <div className="cell-conv-item cell-conv-item--out">
                <span>ENERGI KELUAR</span>
                <strong>{config.energyOut}</strong>
              </div>
            </div>
          </div>

          <p className="cell-demo-note">{config.note}</p>
        </div>
      </div>

      <div className="slide-next-hint s6-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK BATERAI LI-ION</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
