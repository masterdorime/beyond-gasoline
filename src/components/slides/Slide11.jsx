import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Bus, Car, Truck } from 'lucide-react';

const CASES = [
  {
    id: 'city',
    label: 'Mobil kota',
    sub: 'Harian · ringan',
    Icon: Car,
    fit: 'BEV',
    fitTone: 'is-bev',
    headline: 'BEV hampir selalu lebih rasional.',
    summary:
      'Untuk mobil penumpang harian, baterai membutuhkan rantai konversi yang lebih pendek dan infrastruktur listrik yang sudah tersebar.',
    reasons: [
      'Rantai energi lebih pendek: listrik → baterai → motor.',
      'Pengisian dapat dilakukan di rumah, kantor, atau depot.',
      'Biaya per km biasanya lebih rendah pada skala besar.',
    ],
    caveat: 'Hidrogen tetap mungkin untuk armada khusus, tetapi untuk penggunaan harian efisiensi dan infrastrukturnya kurang kompetitif.',
  },
  {
    id: 'fleet',
    label: 'Bus & armada',
    sub: 'Depot terpusat',
    Icon: Bus,
    fit: 'BEV / FCEV',
    fitTone: 'is-mixed',
    headline: 'Bus dan armada: pilih berdasarkan rute dan waktu isi.',
    summary:
      'Depot terpusat membuat dua jalur sama-sama masuk akal. Keputusan bergantung pada pola operasi dan energi yang tersedia di lokasi.',
    reasons: [
      'Depot terpusat memudahkan pengisian malam atau satu stasiun H₂.',
      'Rute tetap membuat kebutuhan energi bisa direncanakan.',
      'Hidrogen menarik saat waktu operasi tinggi dan isi cepat dibutuhkan.',
    ],
    caveat: 'Bandingkan total biaya kepemilikan: harga listrik atau H₂, utilisasi armada, umur kendaraan, dan biaya infrastruktur.',
  },
  {
    id: 'truck',
    label: 'Truk jarak jauh',
    sub: 'Beban berat · jarak jauh',
    Icon: Truck,
    fit: 'FCEV · potensial',
    fitTone: 'is-fcev',
    headline: 'Truk jarak jauh: energi per kg tinggi, isi cepat.',
    summary:
      'Hidrogen menawarkan energi spesifik tinggi dan pengisian beberapa menit — dua hal yang sulit disaingi baterai pada beban dan jarak ekstrem.',
    reasons: [
      'Baterai besar menambah berat dan mengurangi payload.',
      'Pengisian beberapa menit mirip bahan bakar konvensional.',
      'Paling masuk akal di koridor tetap dengan volume H₂ tinggi.',
    ],
    caveat: 'Bukan jaminan menang: efisiensi rendah, harga H₂, dan infrastruktur adalah syarat berat sebelum hidrogen kompetitif.',
  },
];

const H2_WINS = ['Energi per kg', 'Isi ulang cepat', 'Beban berat & jarak jauh', 'Armada terpusat'];
const BEV_WINS = ['Efisiensi listrik → roda', 'Infrastruktur grid', 'Biaya per km skala besar', 'Mobil penumpang harian'];

export function Slide11({ reducedMotion }) {
  const rootRef = useRef(null);
  const [caseIndex, setCaseIndex] = useState(0);
  const active = CASES[caseIndex];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(['.s11-kicker', '.s11-lead', '.s11-compare-col', '.s11-next-hint'], { autoAlpha: 0, y: 16 });
      gsap.set('.s11-title-line', { yPercent: 112, autoAlpha: 1 });
      gsap.set('.s11-panel', { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.s11-kicker', { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.s11-title-line', { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' }, 0.2)
        .to('.s11-lead', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.65)
        .to('.s11-compare-col', { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.12 }, 0.85)
        .to('.s11-panel', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.45)
        .to('.s11-next-hint', { autoAlpha: 1, y: 0, duration: 0.5 }, 1.55);
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`slide slide-11 ${reducedMotion ? 'reduced' : ''}`}
      aria-labelledby="s11-title"
    >
      <div className="s11-grid-bg" aria-hidden="true" />

      <div className="s11-left">
        <div className="kicker s11-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span>11 / USE CASE</span>
        </div>

        <h1 id="s11-title" className="s11-title" aria-label="Kapan hidrogen masuk akal?">
          <span className="s11-title-mask">
            <span className="s11-title-line" aria-hidden="true">
              KAPAN
            </span>
          </span>
          <span className="s11-title-mask">
            <span className="s11-title-line" aria-hidden="true">
              HIDROGEN
            </span>
          </span>
          <span className="s11-title-mask">
            <span className="s11-title-line" aria-hidden="true">
              MASUK AKAL<span className="red-dot">?</span>
            </span>
          </span>
        </h1>

        <p className="s11-lead">
          Hidrogen bukan jawaban untuk semua kendaraan. Ia menjadi menarik ketika beban, jarak, dan waktu isi
          ulang membuat baterai kurang praktis.
        </p>

        <div className="s11-compare">
          <div className="s11-compare-col">
            <span className="s11-compare-title">
              <i aria-hidden="true" />
              HIDROGEN UNGGUL
            </span>
            <ul>
              {H2_WINS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="s11-compare-col">
            <span className="s11-compare-title s11-compare-title--muted">
              <i aria-hidden="true" />
              BATERAI UNGGUL
            </span>
            <ul>
              {BEV_WINS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="s11-right s11-panel">
        <div className="s11-panel-card">
          <div className="s11-panel-head">
            <span className="s11-panel-label">PILIH PENGGUNAAN</span>
            <span className="s11-panel-count">
              {String(caseIndex + 1).padStart(2, '0')} / {String(CASES.length).padStart(2, '0')}
            </span>
          </div>

          <div className="s11-tabs" role="group" aria-label="Pilih penggunaan kendaraan">
            {CASES.map((item, index) => {
              const Icon = item.Icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`s11-tab ${caseIndex === index ? 'is-active' : ''}`}
                  onClick={() => setCaseIndex(index)}
                  aria-pressed={caseIndex === index}
                >
                  <Icon size="1.2em" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.sub}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="s11-result" aria-live="polite">
            <div className="s11-fit-row">
              <span className="s11-fit-label">KECOCOKAN</span>
              <span className={`s11-fit ${active.fitTone}`}>{active.fit}</span>
            </div>
            <h2 className="s11-result-headline">{active.headline}</h2>
            <p className="s11-result-summary">{active.summary}</p>

            <div className="s11-reasons">
              {active.reasons.map((reason, index) => (
                <div className="s11-reason" key={reason}>
                  <span className="s11-reason-num">{String(index + 1).padStart(2, '0')}</span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>

            <div className="s11-caveat">
              <span className="s11-caveat-label">CATATAN</span>
              <p>{active.caveat}</p>
            </div>
          </div>

          <p className="s11-panel-foot">
            Tidak ada teknologi yang selalu unggul. Keputusan adalah optimasi sistem: beban, rute, infrastruktur,
            dan biaya total.
          </p>
        </div>
      </div>

      <div className="slide-next-hint s11-next-hint" aria-hidden="true">
        <span>TEKAN → UNTUK VONIS</span>
        <ArrowRight size="0.95em" strokeWidth={1.7} />
      </div>
    </section>
  );
}
