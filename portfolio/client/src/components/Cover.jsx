import FloorPlanBackground from './FloorPlanBackground.jsx';
import MarkedO from './MarkedO.jsx';

export default function Cover({ name, title }) {
  return (
    <section className="cover" id="top">
      <FloorPlanBackground />
      <div className="cover__title glass glass--dark">
        <h1 className="cover__portfolio"><MarkedO text="PORTFOLIO" /></h1>
        <p className="cover__name" data-intro-target>{name}</p>
        <p className="cover__eyebrow">{title}</p>
        <a className="cover__link" href="#commercial">
          Explore projects <span aria-hidden="true">↘</span>
        </a>
      </div>
      <a href="#profile" className="cover__scroll" aria-label="Scroll to profile">
        <span />
      </a>
    </section>
  );
}
