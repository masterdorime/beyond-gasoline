import {
  CarFront,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';

export function TopBar({ index, total, label = 'OPENING SEQUENCE', onGallery }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true" />
        <span className="brand-name">BEYOND GASOLINE</span>
        <span className="brand-rule" aria-hidden="true" />
        <span className="brand-sub">TOYOTA × ELECTROCHEMISTRY</span>
      </div>
      <button
        type="button"
        className="topbar-gallery"
        onClick={onGallery}
        title="Galeri mobil asli — BEV, HEV, PHEV, FCEV (C)"
        aria-haspopup="dialog"
      >
        <CarFront size="1.15em" strokeWidth={1.7} aria-hidden="true" />
        <span>Galeri Mobil</span>
        <span className="topbar-gallery-count">{total}</span>
      </button>
      <div className="topbar-meta">
        <a
          className="topbar-pdf"
          href={`${import.meta.env.BASE_URL}beyond-gasoline-slides.pdf`}
          download="Beyond-Gasoline-Slides.pdf"
          title="Unduh slide presentasi dalam format PDF"
        >
          <Download size="1.02em" strokeWidth={1.7} aria-hidden="true" />
          <span>PDF</span>
        </a>
        <span className="topbar-label">{label}</span>
        <span className="topbar-count">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </header>
  );
}

export function BottomBar({
  index,
  slides,
  onSelect,
  onOverview,
  onNotes,
  onReplay,
  onFullscreen,
  isFullscreen,
  notesOpen,
}) {
  const compact = slides.length > 6;
  const activeSlide = slides[index];

  return (
    <footer className="bottombar">
      <div className="progress-area">
        {compact && (
          <div className="progress-caption">
            <span>SLIDE {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
            <span className="progress-caption-sep" aria-hidden="true">/</span>
            <strong>{activeSlide.navLabel}</strong>
          </div>
        )}
        <nav className={`progress ${compact ? 'progress--compact' : ''}`} aria-label="Progres slide">
          {slides.map((slide, slideIndex) => {
            const state = slideIndex === index ? 'is-active' : slideIndex < index ? 'is-done' : '';
            return (
              <button
                key={slide.id}
                type="button"
                className={`progress-step ${state}`}
                onClick={() => onSelect(slideIndex)}
                aria-current={slideIndex === index ? 'step' : undefined}
                aria-label={`Slide ${slideIndex + 1}: ${slide.navLabel}`}
                title={slide.navLabel}
              >
                <span className="progress-track" aria-hidden="true">
                  <span className="progress-fill" />
                </span>
                <span className="progress-meta">
                  <span className="progress-num">{String(slideIndex + 1).padStart(2, '0')}</span>
                  <span className="progress-name">{slide.navLabel}</span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="controls" aria-label="Kontrol presentasi">
        <span className="keyhint" aria-hidden="true">
          ← → / SPACE
        </span>
        <button
          type="button"
          className={`control-btn ${notesOpen ? 'is-active' : ''}`}
          onClick={onNotes}
          aria-pressed={notesOpen}
          title="Narasi presenter (N)"
        >
          <FileText size="1.02em" strokeWidth={1.7} aria-hidden="true" />
          <span>Narasi</span>
        </button>
        <button
          type="button"
          className="control-btn"
          onClick={onOverview}
          title="Ikhtisar slide (O)"
        >
          <LayoutGrid size="1.02em" strokeWidth={1.7} aria-hidden="true" />
          <span>Ikhtisar</span>
        </button>
        <button type="button" className="control-btn" onClick={onReplay} title="Putar ulang slide (R)">
          <RotateCcw size="1.02em" strokeWidth={1.7} aria-hidden="true" />
          <span>Ulang</span>
        </button>
        <button
          type="button"
          className="control-btn"
          onClick={onFullscreen}
          title="Layar penuh (F)"
          aria-pressed={isFullscreen}
        >
          {isFullscreen ? (
            <Minimize2 size="1.02em" strokeWidth={1.7} aria-hidden="true" />
          ) : (
            <Maximize2 size="1.02em" strokeWidth={1.7} aria-hidden="true" />
          )}
          <span>{isFullscreen ? 'Keluar' : 'Layar penuh'}</span>
        </button>
      </div>
    </footer>
  );
}

export function EdgeNav({ onPrev, onNext }) {
  return (
    <>
      <button type="button" className="edge-nav edge-nav--prev" onClick={onPrev} aria-label="Slide sebelumnya">
        <ChevronLeft size="1.15em" strokeWidth={1.6} aria-hidden="true" />
      </button>
      <button type="button" className="edge-nav edge-nav--next" onClick={onNext} aria-label="Slide berikutnya">
        <ChevronRight size="1.15em" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </>
  );
}
