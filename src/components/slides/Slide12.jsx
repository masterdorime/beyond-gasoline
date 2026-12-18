import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const TAKEAWAYS = [
  {
    num: '01',
    title: 'Dua elektrokimia, satu motor listrik.',
    text: 'BEV menyimpan listrik di baterai; FCEV membuatnya dari hidrogen di fuel cell.',
  },
  {
    num: '02',
    title: 'Hidrogen adalah pembawa energi.',
    text: 'Setiap konversi memotong efisiensi — jadi hidrogen harus menang di tempat yang tepat.',
  },
  {
    num: '03',
    title: 'Toyota memilih portofolio.',
    text: 'Bukan menolak EV; bertaruh pada banyak jalur karena tidak ada solusi untuk semua.',
    accent: true,
  },
];

const RECAP = ['REDOKS', 'SEL ELEKTROKIMIA', 'BATERAI LI-ION', 'ELEKTROLISIS', 'EFISIENSI', 'USE CASE'];

export function Slide12({ reducedMotion }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s12-kicker', '.s12-lead', '.s12-recap', '.s12-takeaway', '.s12-thanks'], {
        autoAlpha: 0,
        y: 18,
      });
      gsap.set('.s12-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s12-rule', { scaleX: 0, transformOrigin: 'left center' });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s12-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s12-title-line', { yPercent: 0, duration: 0.9, stagger: 0.11, ease: 'power4.out' }, 0.2)
        .to('.s12-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.75)
        .to('.s12-rule', { scaleX: 1, duration: 0.7 }, 0.9)
        .to('.s12-recap', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.0)
        .to('.s12-takeaway', { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, 0.7)
        .to('.s12-thanks', { autoAlpha: 1, y: 0, duration: 0.6 }, 1.35);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-12 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s12-title"
    >
      <div className="s12-bg" aria-hidden="true" />
      <div className="s12-beam" aria-hidden="true" />

      <div className="s12-left">
        <div className="kicker s12-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>13 / VONIS</span>
        </div>

        <h1 id="s12-title" className="s12-title" aria-label="Hidrogen bukan pengganti baterai. Ia pelengkap.">
          <span className="s12-title-mask">
            <span className="s12-title-line" aria-hidden="true">
              HIDROGEN BUKAN
            </span>
          </span>
          <span className="s12-title-mask">
            <span className="s12-title-line" aria-hidden="true">
              PENGGANTI BATERAI.
            </span>
          </span>
          <span className="s12-title-mask">
            <span className="s12-title-line" aria-hidden="true">
              IA <span className="s12-accent">PELENGKAP.</span>
            </span>
          </span>
        </h1>

        <p className="s12-lead">
          Dua elektrokimia, satu motor listrik. Tidak ada solusi tunggal untuk semua transportasi.
        </p>

        <div className="s12-rule" aria-hidden="true" />

        <div className="s12-recap" aria-label="Cakupan materi">
          {RECAP.map((item, index) => (
            <span key={item}>
              {item}
              {index < RECAP.length - 1 && <i aria-hidden="true">·</i>}
            </span>
          ))}
        </div>
      </div>

      <div className="s12-right">
        <div className="s12-takeaways-head">
          <span>TAKEAWAYS</span>
          <span>3 HAL</span>
        </div>

        <div className="s12-takeaways">
          {TAKEAWAYS.map((item) => (
            <article className={`s12-takeaway ${item.accent ? 'is-accent' : ''}`} key={item.num}>
              <span className="s12-takeaway-num">{item.num}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="s12-thanks">
          <span className="s12-thanks-main">TERIMA KASIH</span>
          <span className="s12-thanks-sub">Q&amp;A</span>
        </div>
      </div>
    </section>
  );
}
