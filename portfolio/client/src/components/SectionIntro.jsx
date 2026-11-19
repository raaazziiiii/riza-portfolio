import Img from './Img.jsx';
import DecorativeIllustration from './DecorativeIllustration.jsx';

// The "Selected Commercial Projects" style divider slide
export default function SectionIntro({ section, projects, onOpenProject }) {
  return (
    <section className="slide slide--paper glass" id={section.key}>
      <div className="band">
        <h2 className="band__title band__title--underline">{section.title}</h2>
        <span className="band__number">{section.pageNumber}</span>
      </div>
      <div className="slide__body intro">
        <div className="intro__projects">
          {section.blurb && <p className="intro__blurb">{section.blurb}</p>}
          <ol className="intro__list">
            {projects.map((p) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} onClick={() => onOpenProject(p.slug)}>
                  <span className="intro__name">{p.title}</span>
                  <span className="intro__place">{p.location}</span>
                </a>
              </li>
            ))}
          </ol>
          {section.key === 'exterior' ? (
            <>
              <DecorativeIllustration type="plant" />
              <DecorativeIllustration type="lamp" className="intro__decoration--mobile" />
            </>
          ) : (
            <DecorativeIllustration type="lamp" />
          )}
        </div>
        <Img src={section.image} alt={section.title} className="intro__image" />
      </div>
    </section>
  );
}
