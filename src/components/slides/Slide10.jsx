import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Coins, Container, Droplets, Timer } from 'lucide-react';

const WALLS = [
  {
    num: '01',
    tag: 'KINETIKA',
    title: 'Katalis platinum',
    text: 'ORR di katoda berlangsung lambat; butuh Pt untuk mempercepat. Platinum mahal dan pasokannya terbatas.',
    Icon: Coins,
  },
  {
    num: '02',
    tag: 'AIR & MEMBRAN',
    title: 'Membran & air',
    text: 'Membran harus terhidrasi agar H⁺ lewat; air berlebih membanjiri elektroda, dan saat dingin bisa membeku.',
    Icon: Droplets,
  },
  {
    num: '03',
    tag: 'UMUR',
    title: 'Daya tahan',
    text: 'Katalis dan membran menua oleh siklus beban, start-stop, dan kontaminan. Umur panjang adalah syarat armada.',
    Icon: Timer,
  },
  {
    num: '04',
    tag: 'PENYIMPANAN',
    title: 'Penyimpanan H₂',
    text: '700 bar atau cair pada −253 °C. Kompresi memakan energi; densitas energi per liter rendah.',
    Icon: Container,
  },
];

export function Slide10({ reducedMotion }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s10-kicker', '.s10-lead', '.s10-quote', '.s10-legend', '.s10-next-hint'], {
        autoAlpha: 0,
        y: 16,
      });
      gsap.set('.s10-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s10-wall', { autoAlpha: 0, y: 22 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s10-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s10-title-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.2)
        .to('.s10-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.65)
        .to('.s10-wall', { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.11 }, 0.7)
        .to('.s10-quote', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.05)
        .to('.s10-legend', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.2)
        .to('.s10-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.55);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-10 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s10-title"
    >
      <div className="s10-glow" aria-hidden="true" />

      <div className="s10-left">
        <div className="kicker s10-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>10 / EMPAT TEMBOK</span>
        </div>

        <h1 id="s10-title" className="s10-title" aria-label="Empat tembok elektrokimia.">
          <span className="s10-title-mask">
            <span className="s10-title-line" aria-hidden="true">
              EMPAT
            </span>
          </span>
          <span className="s10-title-mask">
            <span className="s10-title-line" aria-hidden="true">
              TEMBOK
            </span>
          </span>
          <span className="s10-title-mask">
            <span className="s10-title-line" aria-hidden="true">
              ELEKTROKIMIA<span className="red-dot">.</span>
            </span>
          </span>
        </h1>

        <p className="s10-lead">
          Hidrogen belum menjadi arus utama bukan karena satu masalah tunggal, melainkan karena empat batas
          yang saling menguatkan.
        </p>

        <div className="s10-quote">
          <span className="s10-quote-mark" aria-hidden="true">“</span>
          <p>
            Ini bukan masalah pemasaran.
            <br />
            Ini batas material dan kinetika.
          </p>
        </div>

        <div className="s10-legend">Pt = platinum · ORR = oxygen reduction reaction · PEM = proton exchange membrane</div>
      </div>

      <div className="s10-grid">
        {WALLS.map(({ num, tag, title, text, Icon }) => (
          <article className="s10-wall" key={num}>
            <div className="s10-wall-top">
              <span className="s10-wall-num">{num}</span>
              <span className="s10-wall-tag">{tag}</span>
              <Icon className="s10-wall-icon" size="1.35em" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h2 className="s10-wall-title">{title}</h2>
            <p className="s10-wall-text">{text}</p>
            <span className="s10-wall-line" aria-hidden="true" />
          </article>
        ))}
      </div>

      <div className="slide-next-hint s10-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK USE CASE</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
