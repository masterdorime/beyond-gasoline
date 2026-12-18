import { X } from 'lucide-react';

function ThumbContent({ slideId }) {
  if (slideId === 'electric-race') {
    return (
      <div className="ov-art ov-art--1">
        <span className="ov-art-line" />
        <span className="ov-art-tag">EV</span>
        <span className="ov-art-tag ov-art-tag--ghost">GRID</span>
        <span className="ov-art-tag ov-art-tag--ghost">CELL</span>
      </div>
    );
  }
  if (slideId === 'multi-pathway') {
    return (
      <div className="ov-art ov-art--2">
        {['HEV', 'PHEV', 'BEV', 'FCEV'].map((code) => (
          <span key={code} className={`ov-powertrain ${code === 'FCEV' ? 'is-fcev' : ''}`}>
            {code}
          </span>
        ))}
      </div>
    );
  }
  if (slideId === 'why-hydrogen') {
    return (
      <div className="ov-art ov-art--3">
        <span>H₂</span>
        <i aria-hidden="true">→</i>
        <span>FUEL CELL</span>
        <i aria-hidden="true">→</i>
        <span>e⁻</span>
        <i aria-hidden="true">→</i>
        <span>MOTOR</span>
      </div>
    );
  }
  if (slideId === 'pem-fuel-cell') {
    return (
      <div className="ov-art ov-art--4">
        <span>H₂ → 2H⁺ + 2e⁻</span>
        <span>½O₂ + 2H⁺ + 2e⁻ → H₂O</span>
        <span className="ov-art-overall">H₂ + ½O₂ → H₂O</span>
      </div>
    );
  }
  if (slideId === 'redoks') {
    return (
      <div className="ov-art ov-art--4">
        <span>Zn → Zn²⁺ + 2e⁻</span>
        <span>Cu²⁺ + 2e⁻ → Cu</span>
        <span className="ov-art-overall">REDOKS = TRANSFER e⁻</span>
      </div>
    );
  }
  if (slideId === 'sel-elektrokimia') {
    return (
      <div className="ov-art ov-art--4">
        <span>KIMIA → LISTRIK</span>
        <span>LISTRIK → KIMIA</span>
        <span className="ov-art-overall">ANODA OKSIDASI · KATODA REDUKSI</span>
      </div>
    );
  }
  if (slideId === 'baterai-liion') {
    return (
      <div className="ov-art ov-art--3">
        <span>Li⁺</span>
        <i aria-hidden="true">⇄</i>
        <span>GRAFIT</span>
        <i aria-hidden="true">|</i>
        <span>OKSIDA LOGAM</span>
      </div>
    );
  }
  if (slideId === 'elektrolisis') {
    return (
      <div className="ov-art ov-art--4">
        <span>2H₂O → 2H₂ + O₂</span>
        <span>1,23 V minimum</span>
        <span className="ov-art-overall">~1,8–2,0 V praktis</span>
      </div>
    );
  }
  if (slideId === 'efisiensi') {
    return (
      <div className="ov-art ov-art--3">
        <span>100</span>
        <i aria-hidden="true">→</i>
        <span>70</span>
        <i aria-hidden="true">→</i>
        <span>63</span>
        <i aria-hidden="true">→</i>
        <span>35</span>
        <i aria-hidden="true">→</i>
        <span>31</span>
      </div>
    );
  }
  if (slideId === 'empat-tembok') {
    return (
      <div className="ov-art ov-art--2">
        {['Pt', 'H₂O', 'UMUR', '700 bar'].map((code, chipIndex) => (
          <span key={code} className={`ov-powertrain ${chipIndex === 0 ? 'is-fcev' : ''}`}>
            {code}
          </span>
        ))}
      </div>
    );
  }
  if (slideId === 'use-case') {
    return (
      <div className="ov-art ov-art--2">
        {['MOBIL KOTA', 'BUS', 'TRUK'].map((code) => (
          <span key={code} className="ov-powertrain">
            {code}
          </span>
        ))}
      </div>
    );
  }
  if (slideId === 'tim-penyusun') {
    return (
      <div className="ov-art ov-art--4 ov-art--team">
        <span>5 ANGGOTA KELOMPOK</span>
        <span>NAMA · NIM</span>
        <span className="ov-art-overall">TIM PENYUSUN.</span>
      </div>
    );
  }
  return (
    <div className="ov-art ov-art--4">
      <span>HIDROGEN ≠ PENGGANTI</span>
      <span className="ov-art-overall">IA PELENGKAP.</span>
    </div>
  );
}

export function Overview({ slides, currentIndex, onSelect, onClose }) {
  return (
    <div
      className="overview"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="overview-panel">
        <header className="overview-head">
          <div>
            <div className="kicker">
              <span className="kicker-mark" aria-hidden="true" />
              <span>{slides.length > 4 ? `IKHTISAR / ${slides.length} SLIDE` : 'IKHTISAR / OPENING SEQUENCE'}</span>
            </div>
            <h2 id="overview-title">
              {slides.length > 12
                ? 'Tiga belas slide. Dari EV ke elektrokimia.'
                : slides.length > 4
                  ? 'Dua belas slide. Dari EV ke elektrokimia.'
                  : 'Empat slide. Satu taruhan elektrokimia.'}
            </h2>
          </div>
          <button type="button" className="overview-close" onClick={onClose} aria-label="Tutup ikhtisar" autoFocus>
            <X size="1.1em" strokeWidth={1.7} aria-hidden="true" />
            <span>ESC</span>
          </button>
        </header>

        <div className="overview-grid" data-count={slides.length}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`overview-card ${index === currentIndex ? 'is-current' : ''}`}
              onClick={() => onSelect(index)}
              aria-label={`Buka slide ${index + 1}: ${slide.cardTitle}`}
              aria-current={index === currentIndex ? 'true' : undefined}
            >
              <div className={`overview-thumb thumb-${index + 1}`}>
                <div className="overview-thumb-top">
                  <span>{slide.number}</span>
                  <span>{slide.navLabel.toUpperCase()}</span>
                </div>
                <ThumbContent slideId={slide.id} />
              </div>
              <div className="overview-card-body">
                <span className="overview-card-index">
                  SLIDE {slide.number} · {slide.duration}
                  {index === currentIndex && <em className="overview-now">SEDANG TAMPIL</em>}
                </span>
                <h3>{slide.cardTitle}</h3>
                <p>{slide.cardSubtitle}</p>
              </div>
            </button>
          ))}
        </div>

        <footer className="overview-foot">
          <span>← → / SPACE · navigasi</span>
          <span>O · ikhtisar</span>
          <span>N · narasi presenter</span>
          <span>F · layar penuh</span>
        </footer>
      </div>
    </div>
  );
}
