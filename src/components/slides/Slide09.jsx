import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, BatteryCharging, Fuel } from 'lucide-react';

const PATHS = {
  fcev: {
    label: 'JALUR HIDROGEN',
    sub: 'FCEV',
    icon: Fuel,
    result: 31,
    steps: [
      { name: 'Listrik awal', value: 100, factor: '100' },
      { name: 'Elektrolisis', value: 70, factor: '× 0,70' },
      { name: 'Kompresi & distribusi', value: 63, factor: '× 0,90' },
      { name: 'Fuel cell', value: 35, factor: '× 0,55' },
      { name: 'Motor listrik', value: 31, factor: '× 0,90' },
    ],
    note: 'Jalur hidrogen melewati dua konversi tambahan: elektrolisis dan fuel cell. Di sinilah sebagian besar energi hilang.',
  },
  bev: {
    label: 'JALUR BATERAI',
    sub: 'BEV',
    icon: BatteryCharging,
    result: 79,
    steps: [
      { name: 'Listrik awal', value: 100, factor: '100' },
      { name: 'Pengisian', value: 92, factor: '× 0,92' },
      { name: 'Baterai', value: 87, factor: '× 0,95' },
      { name: 'Motor listrik', value: 79, factor: '× 0,90' },
    ],
    note: 'Jalur baterai tidak melewati elektrolisis dan fuel cell. Namun angka ini belum memasukkan efisiensi pembangkitan listrik.',
  },
};

const CRITERIA = [
  ['Isi ulang', 'H₂: beberapa menit · BEV: puluhan menit (fast charging)'],
  ['Muatan & jangkauan', 'H₂ unggul secara gravimetrik untuk beban berat'],
  ['Infrastruktur', 'Listrik lebih tersebar; H₂ masih terbatas'],
];

export function Slide09({ reducedMotion }) {
  const rootRef = useRef(null);
  const [path, setPath] = useState('fcev');
  const config = PATHS[path];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s9-kicker', '.s9-lead', '.s9-criteria', '.s9-next-hint'], { autoAlpha: 0, y: 16 });
      gsap.set('.s9-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s9-lab', { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s9-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s9-title-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.2)
        .to('.s9-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.65)
        .to('.s9-criteria', { autoAlpha: 1, y: 0, duration: 0.55 }, 0.9)
        .to('.s9-lab', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.45)
        .to('.s9-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.55);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-09 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s9-title"
    >
      <div className="s9-grid-bg" aria-hidden="true" />

      <div className="s9-left">
        <div className="kicker s9-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>10 / EFISIENSI</span>
        </div>

        <h1 id="s9-title" className="s9-title" aria-label="Setiap konversi memotong energi.">
          <span className="s9-title-mask">
            <span className="s9-title-line" aria-hidden="true">
              SETIAP KONVERSI
            </span>
          </span>
          <span className="s9-title-mask">
            <span className="s9-title-line" aria-hidden="true">
              MEMOTONG
            </span>
          </span>
          <span className="s9-title-mask">
            <span className="s9-title-line" aria-hidden="true">
              ENERGI<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s9-lead">
          Mulai dari 100 unit listrik. Setiap tahap konversi mengalikan sisa energi dengan faktor efisiensinya.
          Jalur hidrogen memiliki lebih banyak tahap daripada jalur baterai.
        </p>

        <div className="s9-criteria">
          <span className="s9-criteria-title">EFISIENSI BUKAN SATU-SATUNYA KRITERIA</span>
          {CRITERIA.map(([title, text]) => (
            <div className="s9-criterion" key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="s9-right s9-lab">
        <div className="s9-lab-panel">
          <div className="s9-lab-head">
            <span className="s9-lab-label">RANTAI KONVERSI ENERGI</span>
            <span className="s9-lab-tag">ILUSTRATIF · 100 UNIT LISTRIK</span>
          </div>

          <div className="s9-tabs" role="group" aria-label="Pilih jalur kendaraan">
            {Object.entries(PATHS).map(([key, item]) => {
              const Icon = item.icon;
              return (
                <button
                  key={key}
                  type="button"
                  className={`s9-tab ${path === key ? 'is-active' : ''}`}
                  onClick={() => setPath(key)}
                  aria-pressed={path === key}
                >
                  <Icon size="1.05em" strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.sub}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="s9-result" aria-live="polite">
            <div className="s9-result-main">
              <span>UNIT TERSISA DI RODA</span>
              <strong>
                ≈ {config.result}
                <small>/ 100</small>
              </strong>
            </div>
            <p>{config.note}</p>
          </div>

          <div className="s9-chart" style={{ gridTemplateColumns: `repeat(${config.steps.length}, minmax(0, 1fr))` }}>
            {config.steps.map((step, index) => (
              <div className={`s9-col ${index === config.steps.length - 1 ? 'is-final' : ''}`} key={step.name}>
                <div className="s9-col-top">
                  <strong>{step.value}</strong>
                  <span>{step.factor}</span>
                </div>
                <div className="s9-bar-track" aria-hidden="true">
                  <span className="s9-bar" style={{ height: `${step.value}%` }} />
                </div>
                <div className="s9-col-label">{step.name}</div>
              </div>
            ))}
          </div>

          <div className="s9-chart-axis" aria-hidden="true">
            <span>100</span>
            <span>50</span>
            <span>0</span>
          </div>

          <p className="s9-lab-foot">
            Angka ilustratif; aktual bergantung teknologi, sumber listrik, dan asumsi rantai. BEV: listrik → pengisian → baterai → motor.
          </p>
        </div>
      </div>

      <div className="slide-next-hint s9-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK EMPAT TEMBOK</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
