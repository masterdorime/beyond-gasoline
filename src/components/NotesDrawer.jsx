import { X } from 'lucide-react';
import { PRESENTER_SCRIPTS } from '../data/scripts';

export function NotesDrawer({ slide, index, total, onClose }) {
  const script = PRESENTER_SCRIPTS[slide.id] ?? [];

  return (
    <aside className="notes-drawer" aria-label="Narasi presenter">
      <header className="notes-head">
        <div>
          <div className="kicker">
            <span className="kicker-mark" aria-hidden="true" />
            <span>NARASI PRESENTER</span>
          </div>
          <span className="notes-count">
            SLIDE {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <button type="button" className="notes-close" onClick={onClose} aria-label="Tutup narasi presenter">
          <X size="1.05em" strokeWidth={1.7} aria-hidden="true" />
          <span>N</span>
        </button>
      </header>

      <div className="notes-scroll">
        <span className="notes-chapter">{slide.chapter}</span>
        <h2 className="notes-title">{slide.cardTitle}</h2>

        {script.length > 0 && (
          <div className="notes-script">
            <span className="notes-label">SKRIP PRESENTASI</span>
            {script.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}

        <div className="notes-quote">
          <span className="notes-label">NARASI SINGKAT</span>
          <p>“{slide.narration}”</p>
        </div>

        <div className="notes-block">
          <span className="notes-label">CATATAN ILMIAH</span>
          <ul>
            {slide.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="notes-block">
          <span className="notes-label">SUMBER</span>
          <ul>
            {slide.sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="notes-foot">
        <span>N / ESC untuk menutup</span>
        <span>← → tetap berpindah slide</span>
      </footer>
    </aside>
  );
}
