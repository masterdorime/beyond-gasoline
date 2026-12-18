import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { CARS, CAR_CATEGORIES } from '../data/cars.js';

export function CarGallery({ onClose }) {
  const [filter, setFilter] = useState('ALL');
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const visibleCars = useMemo(
    () => (filter === 'ALL' ? CARS : CARS.filter((car) => car.category === filter)),
    [filter],
  );

  const countFor = (category) =>
    category === 'ALL' ? CARS.length : CARS.filter((car) => car.category === category).length;

  return (
    <div
      className="car-gallery"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-gallery-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="car-gallery-panel">
        <header className="car-gallery-head">
          <div>
            <div className="kicker">
              <span className="kicker-mark" aria-hidden="true" />
              <span>GALERI MOBIL ASLI</span>
            </div>
            <h2 id="car-gallery-title">DARI BEV HINGGA FCEV.</h2>
            <p className="car-gallery-lede">
              Kendaraan produksi nyata di balik teknologi yang kita bahas — foto asli, bukan render 3D.
              Pilih kategori untuk melihat perbedaannya.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="overview-close car-gallery-close"
            onClick={onClose}
            aria-label="Tutup galeri mobil"
          >
            <X size="1.05em" strokeWidth={1.7} aria-hidden="true" />
            <span>ESC</span>
          </button>
        </header>

        <div className="car-gallery-bar">
          <div className="car-filters" role="group" aria-label="Filter jenis kendaraan">
            {CAR_CATEGORIES.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`car-filter ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  title={category.full}
                  onClick={() => setFilter(category.id)}
                >
                  <span>{category.label}</span>
                  <span className="car-filter-count">{String(countFor(category.id)).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
          <span className="car-gallery-note" aria-live="polite">
            {String(visibleCars.length).padStart(2, '0')} kendaraan · foto Wikimedia Commons
          </span>
        </div>

        <div className="car-scroll">
          <div className="car-grid">
            {visibleCars.map((car) => (
              <article className="car-card" key={car.id}>
                <div className="car-photo">
                  <img
                    src={`${import.meta.env.BASE_URL}cars/${car.id}.jpg`}
                    alt={`${car.name} — ${car.body} ${car.category}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={`car-badge car-badge--${car.category.toLowerCase()}`}>{car.category}</span>
                  <span className="car-year">{car.year}</span>
                </div>
                <div className="car-card-body">
                  <span className="car-brand">
                    {car.brand} · {car.body}
                  </span>
                  <h3>{car.name}</h3>
                  <span className="car-tagline">{car.tagline}</span>
                  <p>{car.description}</p>
                  <a
                    className="car-credit"
                    href={car.source}
                    target="_blank"
                    rel="noreferrer"
                    title={`Sumber foto: ${car.credit} / ${car.license}`}
                  >
                    <span>
                      Foto: {car.credit} · {car.license}
                    </span>
                    <ExternalLink size="1em" strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
