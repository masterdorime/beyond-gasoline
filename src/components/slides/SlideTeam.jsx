import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const MEMBERS = [
  { no: '01', name: 'Tristan Edgina Rakahdewa', nim: '101032600219' },
  { no: '02', name: 'Diral Mayendri Pratama', nim: '101032630005' },
  { no: '03', name: 'Afzal Andika Fikri', nim: '101032600058' },
  { no: '04', name: 'Refa Miftah Sabila', nim: '101032600120' },
  { no: '05', name: 'Dhika Dearlysyah Zai', nim: '101032630032' },
];

export function SlideTeam({ reducedMotion }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.team-kicker', '.team-lead', '.team-meta', '.team-row', '.team-list-head'], {
        autoAlpha: 0,
        y: 16,
      });
      gsap.set('.team-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.team-rule', { scaleX: 0, transformOrigin: 'left center' });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.team-kicker', { autoAlpha: 1, y: 0, duration: 0.45 }, 0.08)
        .to('.team-title-line', { yPercent: 0, duration: 0.85, stagger: 0.11, ease: 'power4.out' }, 0.16)
        .to('.team-lead', { autoAlpha: 1, y: 0, duration: 0.55 }, 0.55)
        .to('.team-rule', { scaleX: 1, duration: 0.65 }, 0.68)
        .to('.team-list-head', { autoAlpha: 1, y: 0, duration: 0.45 }, 0.45)
        .to('.team-row', { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 }, 0.55)
        .to('.team-meta', { autoAlpha: 1, y: 0, duration: 0.55 }, 1.0);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-team ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="team-title"
    >
      <div className="team-bg" aria-hidden="true" />
      <div className="team-beam" aria-hidden="true" />

      <div className="team-left">
        <div className="kicker team-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>02 / ANGGOTA KELOMPOK</span>
        </div>

        <h1 id="team-title" className="team-title" aria-label="Tim penyusun.">
          <span className="team-title-mask">
            <span className="team-title-line" aria-hidden="true">
              TIM
            </span>
          </span>
          <span className="team-title-mask">
            <span className="team-title-line" aria-hidden="true">
              PENYUSUN<span className="team-accent">.</span>
            </span>
          </span>
        </h1>

        <p className="team-lead">
          Lima anggota kelompok di balik <em>Beyond Gasoline</em> — dari riset elektrokimia hingga
          presentasi ini.
        </p>

        <div className="team-rule" aria-hidden="true" />

        <div className="team-meta">
          <span>
            <strong>05</strong> Anggota
          </span>
          <span>
            <strong>13</strong> Slide
          </span>
          <span>
            <strong>01</strong> Kelompok
          </span>
        </div>
      </div>

      <div className="team-right">
        <div className="team-list-head" aria-hidden="true">
          <span>NO.</span>
          <span>NAMA LENGKAP</span>
          <span>NIM</span>
        </div>

        <ol className="team-list" aria-label="Daftar anggota kelompok">
          {MEMBERS.map((member) => (
            <li className="team-row" key={member.nim}>
              <span className="team-num" aria-hidden="true">
                {member.no}
              </span>
              <span className="team-name">{member.name}</span>
              <span className="team-nim">
                <span className="team-nim-label">NIM</span>
                {member.nim}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
