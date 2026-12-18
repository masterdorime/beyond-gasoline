import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, PlugZap, Zap } from 'lucide-react';
import { Slide7Scene } from '../scenes/Slide7Scene.jsx';

const MODE_COPY = {
  discharge: {
    tab: 'PAKAI',
    tabSub: 'discharge',
    status: 'DISCHARGE',
    headline: 'Li⁺: grafit → oksida logam',
    desc: 'Elektroda negatif (grafit) berperan sebagai anoda — oksidasi. Elektroda positif (oksida logam) berperan sebagai katoda — reduksi.',
    electron: 'Elektron di rangkaian luar: negatif → positif',
  },
  charge: {
    tab: 'ISI',
    tabSub: 'charge',
    status: 'CHARGE',
    headline: 'Li⁺: oksida logam → grafit',
    desc: 'Sumber listrik memaksa reaksi berbalik. Elektroda negatif kini menjadi katoda (reduksi); elektroda positif menjadi anoda (oksidasi).',
    electron: 'Elektron di rangkaian luar: positif → negatif',
  },
};

const FACTS = [
  ['01', 'Interkalasi', 'Li⁺ masuk ke celah antar lapisan host tanpa merusak kerangkanya.'],
  ['02', 'Elektrolit', 'Elektrolit mengantar Li⁺; elektron tidak melewatinya.'],
  ['03', 'Rangkaian luar', 'Elektron mengalir melalui kabel dan beban — itulah arus listrik.'],
];

export function Slide07({ reducedMotion }) {
  const rootRef = useRef(null);
  const flowRef = useRef({ flow: 0 });
  const [mode, setMode] = useState('discharge');
  const copy = MODE_COPY[mode];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(
        ['.s7-kicker', '.s7-lead', '.s7-toggle', '.s7-readout', '.s7-fact', '.s7-footnote', '.s7-next-hint'],
        { autoAlpha: 0, y: 16 },
      );
      gsap.set('.s7-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s7-visual', { autoAlpha: 0, y: 14 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s7-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s7-title-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.2)
        .to('.s7-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.65)
        .to('.s7-toggle', { autoAlpha: 1, y: 0, duration: 0.55 }, 0.82)
        .to('.s7-readout', { autoAlpha: 1, y: 0, duration: 0.55 }, 0.95)
        .to('.s7-fact', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, 1.08)
        .to('.s7-footnote', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.32)
        .to('.s7-visual', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.45)
        .to('.s7-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.65);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const target = mode === 'charge' ? 1 : 0;
    if (reducedMotion) {
      flowRef.current.flow = target;
      return undefined;
    }
    const tween = gsap.to(flowRef.current, {
      flow: target,
      duration: 0.85,
      ease: 'power2.inOut',
      overwrite: true,
    });
    return () => {
      tween.kill();
    };
  }, [mode, reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-07 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s7-title"
    >
      <div className="s7-scrim" aria-hidden="true" />

      <div className="s7-copy">
        <div className="kicker s7-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>08 / BATERAI LI-ION</span>
        </div>

        <h1 id="s7-title" className="s7-title" aria-label="Baterai: energi yang disimpan.">
          <span className="s7-title-mask">
            <span className="s7-title-line" aria-hidden="true">
              BATERAI:
            </span>
          </span>
          <span className="s7-title-mask">
            <span className="s7-title-line" aria-hidden="true">
              ENERGI YANG
            </span>
          </span>
          <span className="s7-title-mask">
            <span className="s7-title-line" aria-hidden="true">
              DISIMPAN<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s7-lead">
          Tidak ada pembakaran. Saat dipakai, Li⁺ berpindah dari elektroda negatif ke elektroda positif;
          elektron lewat rangkaian luar. Saat diisi, arahnya dibalik.
        </p>

        <div className="s7-toggle" role="group" aria-label="Pilih mode baterai">
          {Object.entries(MODE_COPY).map(([key, item]) => {
            const Icon = key === 'discharge' ? Zap : PlugZap;
            return (
              <button
                key={key}
                type="button"
                className={`s7-mode-btn ${mode === key ? 'is-active' : ''}`}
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

        <div className="s7-readout" aria-live="polite">
          <div className="s7-readout-top">
            <span>MODE · {copy.status}</span>
            <span>{copy.electron}</span>
          </div>
          <strong className="s7-readout-headline">{copy.headline}</strong>
          <p>{copy.desc}</p>
        </div>

        <div className="s7-facts">
          {FACTS.map(([num, title, text]) => (
            <div className="s7-fact" key={num}>
              <span className="s7-fact-num">{num}</span>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="s7-footnote">
          Anoda = oksidasi · Katoda = reduksi. Peran elektroda mengikuti arah reaksi.
        </p>
      </div>

      <div className="s7-visual">
        <Slide7Scene flowRef={flowRef} mode={mode} reducedMotion={reducedMotion} />
      </div>

      <div className="slide-next-hint s7-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK ELEKTROLISIS</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
