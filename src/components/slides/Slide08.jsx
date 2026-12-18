import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Zap } from 'lucide-react';

const THERMO_V = 1.229;
const PRESETS = [
  { label: 'Minimum', value: 1.23 },
  { label: 'Praktis', value: 1.9 },
  { label: 'Tinggi', value: 2.1 },
];

function formatVoltage(value) {
  return value.toFixed(2).replace('.', ',');
}

export function Slide08({ reducedMotion }) {
  const rootRef = useRef(null);
  const [voltage, setVoltage] = useState(1.9);
  const eta = Math.min(100, (THERMO_V / voltage) * 100);

  const status =
    voltage <= 1.3
      ? 'Di dekat batas termodinamika. Reaksi bisa terjadi secara termodinamika, tetapi lajunya sangat lambat tanpa katalis dan overpotensial.'
      : voltage <= 2.05
        ? 'Rentang operasi umum sel elektrolisis. Overpotensial dan resistansi menambah tegangan di atas batas minimum.'
        : 'Tegangan tinggi: sebagian besar energi listrik tambahan menjadi panas, sehingga efisiensi voltase turun.';

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s8-kicker', '.s8-lead', '.s8-eq', '.s8-note', '.s8-colors', '.s8-next-hint'], {
        autoAlpha: 0,
        y: 16,
      });
      gsap.set('.s8-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s8-lab', { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s8-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s8-title-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.2)
        .to('.s8-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.65)
        .to('.s8-eq', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0.85)
        .to('.s8-note', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.1)
        .to('.s8-colors', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.25)
        .to('.s8-lab', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.45)
        .to('.s8-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.65);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-08 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s8-title"
    >
      <div className="s8-grid-bg" aria-hidden="true" />

      <div className="s8-left">
        <div className="kicker s8-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>08 / ELEKTROLISIS</span>
        </div>

        <h1 id="s8-title" className="s8-title" aria-label="Hidrogen butuh listrik.">
          <span className="s8-title-mask">
            <span className="s8-title-line" aria-hidden="true">
              HIDROGEN
            </span>
          </span>
          <span className="s8-title-mask">
            <span className="s8-title-line" aria-hidden="true">
              BUTUH LISTRIK<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s8-lead">
          Untuk memecah air menjadi H₂ dan O₂, kita harus memasukkan energi listrik. Secara termodinamika
          dibutuhkan setidaknya 1,23 V — tetapi sel nyata beroperasi lebih tinggi.
        </p>

        <div className="s8-eqs" aria-label="Persamaan elektrolisis air">
          <div className="s8-eq">
            <span>ANODA · OER</span>
            <code>2H₂O → O₂ + 4H⁺ + 4e⁻</code>
          </div>
          <div className="s8-eq">
            <span>KATODA · HER</span>
            <code>4H⁺ + 4e⁻ → 2H₂</code>
          </div>
          <div className="s8-eq s8-eq--overall">
            <span>KESELURUHAN</span>
            <code>2H₂O → 2H₂ + O₂</code>
          </div>
        </div>

        <div className="s8-note">
          <span className="s8-note-mark" aria-hidden="true" />
          <p>
            <strong>Hidrogen adalah pembawa energi, bukan sumber energi primer.</strong> Produksi, kompresi,
            dan distribusinya semuanya membutuhkan energi.
          </p>
        </div>

        <div className="s8-colors">
          <span className="s8-colors-label">WARNA H₂ MENGIKUTI SUMBER LISTRIK</span>
          <div className="s8-color-list">
            <span><i className="s8-swatch s8-swatch--grey" aria-hidden="true" /> Abu-abu · gas alam</span>
            <span><i className="s8-swatch s8-swatch--blue" aria-hidden="true" /> Biru · fosil + CCUS</span>
            <span><i className="s8-swatch s8-swatch--green" aria-hidden="true" /> Hijau · listrik rendah karbon</span>
          </div>
        </div>
      </div>

      <div className="s8-right s8-lab">
        <div className="s8-lab-panel">
          <div className="s8-lab-head">
            <span className="s8-lab-label">SIMULASI TEGANGAN ELEKTROLISIS</span>
            <span className="s8-lab-state">
              <Zap size="0.95em" strokeWidth={1.8} aria-hidden="true" />
              2 H₂O → 2 H₂ + O₂
            </span>
          </div>

          <div className="s8-readouts" aria-live="polite">
            <div className="s8-readout">
              <span>TEGANGAN SEL</span>
              <strong>
                {formatVoltage(voltage)}
                <small>V</small>
              </strong>
            </div>
            <div className="s8-readout s8-readout--eta">
              <span>EFISIENSI VOLTASE</span>
              <strong>
                ≈ {Math.round(eta)}
                <small>%</small>
              </strong>
            </div>
          </div>

          <div className="s8-slider-wrap">
            <label className="sr-only" htmlFor="s8-voltage">
              Tegangan sel elektrolisis dalam volt
            </label>
            <input
              id="s8-voltage"
              className="s8-slider"
              type="range"
              min="1.23"
              max="2.2"
              step="0.01"
              value={voltage}
              onChange={(event) => setVoltage(Number(event.target.value))}
              aria-valuetext={`${formatVoltage(voltage)} volt, efisiensi voltase ${Math.round(eta)} persen`}
            />
            <div className="s8-ticks" aria-hidden="true">
              <span>1,23 V<small>minimum</small></span>
              <span>1,48 V<small>netral panas</small></span>
              <span>1,8 V</span>
              <span>2,0 V</span>
              <span>2,2 V</span>
            </div>
          </div>

          <div className="s8-eta-bar" aria-hidden="true">
            <span className="s8-eta-marker" style={{ left: `${Math.min(100, (1.229 / 2.2) * 100)}%` }} />
            <span className="s8-eta-fill" style={{ width: `${eta}%` }} />
          </div>

          <div className="s8-status">
            <span className="s8-status-label">EFISIENSI VOLTASE = 1,23 V ÷ V SEL</span>
            <p>{status}</p>
          </div>

          <div className="s8-presets" role="group" aria-label="Preset tegangan">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className={`s8-preset ${Math.abs(voltage - preset.value) < 0.015 ? 'is-active' : ''}`}
                onClick={() => setVoltage(preset.value)}
                aria-pressed={Math.abs(voltage - preset.value) < 0.015}
              >
                <span>{preset.label}</span>
                <strong>{formatVoltage(preset.value)} V</strong>
              </button>
            ))}
          </div>

          <p className="s8-lab-foot">
            Ilustrasi batas termodinamika. Efisiensi sistem nyata lebih rendah karena kerugian Faradaic, pompa,
            pendingin, dan auxiliary.
          </p>
        </div>
      </div>

      <div className="slide-next-hint s8-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK RANTAI EFISIENSI</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
