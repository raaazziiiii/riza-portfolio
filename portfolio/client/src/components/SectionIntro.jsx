import Img from './Img.jsx';

// The "Selected Commercial Projects" style divider slide
export default function SectionIntro({ section, projects, onOpenProject, imageDesktopOnly = false }) {
  return (
    <section className="slide slide--paper glass" id={section.key}>
      <div className="band">
        <h2 className="band__title band__title--underline">{section.title}</h2>
      </div>
      <div className={`slide__body intro${section.image ? '' : ' intro--text-only'}`}>
        <div className="intro__projects">
          {section.blurb && <p className="intro__blurb">{section.blurb}</p>}
          <ol className="intro__list">
            {projects.map((p, index) => (
              <li key={p.slug} style={{ animationDelay: `${Math.min(index, 8) * 55}ms` }}>
                <a href={`#${p.slug}`} onClick={() => onOpenProject(p.slug)}>
                  <span className="intro__copy">
                    <span className="intro__name">{p.title}</span>
                    <span className="intro__place">{p.location}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        {section.image && (
          <Img
            src={section.image}
            alt={section.title}
            className={`intro__image${imageDesktopOnly ? ' intro__image--desktop-only' : ''}`}
          />
        )}
      </div>
    </section>
  );
}
