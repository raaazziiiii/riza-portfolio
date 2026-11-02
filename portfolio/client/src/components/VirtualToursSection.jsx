import { useState } from 'react';

function VirtualTourCard({ tour, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className={`virtual-tour glass${isOpen ? ' is-open' : ''}`}>
      <div className="virtual-tour__heading">
        <div>
          <span className="virtual-tour__index">{String(index + 1).padStart(2, '0')} / 360°</span>
          <h3>{tour.title}</h3>
        </div>
        {isOpen && (
          <button className="virtual-tour__close" type="button" onClick={() => setIsOpen(false)}>
            Close tour
          </button>
        )}
      </div>

      <div className="virtual-tour__stage">
        {isOpen ? (
          <iframe
            title={`${tour.title} 360° virtual tour`}
            src={tour.url}
            loading="lazy"
            allow="fullscreen; accelerometer; gyroscope; magnetometer; xr-spatial-tracking"
          />
        ) : (
          <button
            className="virtual-tour__poster"
            type="button"
            aria-label={`Explore ${tour.title} in 360 degrees`}
            onClick={() => setIsOpen(true)}
          >
            <img className="virtual-tour__poster-image" src={tour.poster} alt="" loading="lazy" />
            <span className="virtual-tour__orbit" aria-hidden="true">360°</span>
            <span className="virtual-tour__play" aria-hidden="true">▶</span>
            <span className="virtual-tour__prompt">Explore in 360°</span>
          </button>
        )}
      </div>
    </article>
  );
}

export default function VirtualToursSection({ tours }) {
  return (
    <section className="slide slide--paper glass virtual-tours" id="virtual-tours">
      <div className="band">
        <div>
          <h2 className="band__title">360° Virtual Tours</h2>
          <p className="band__sub">Step inside selected spaces</p>
        </div>
        <span className="band__number">{String(tours.length).padStart(2, '0')}</span>
      </div>
      <div className="slide__body">
        <p className="virtual-tours__intro">
          Explore each space from every angle. Select a project to load its interactive tour here.
        </p>
        <div className="virtual-tours__grid">
          {tours.map((tour, index) => (
            <VirtualTourCard key={tour.slug} tour={tour} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
