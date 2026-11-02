import { useState } from 'react';
import Img from './Img.jsx';
import TourPlayer from './TourPlayer.jsx';
import { Rule } from './Profile.jsx';

export default function ProjectSlide({ project, number, onOpen }) {
  const tabs = [];
  if (project.renders?.length) tabs.push('3D renders');
  if (project.drawings?.length) tabs.push('Drawings');
  if (project.tour360Url) tabs.push('360° tour');
  const [tab, setTab] = useState(tabs[0]);

  const renderItems = (project.renders || []).map((src) => ({ src, label: '' }));
  const drawingItems = project.drawings || [];

  const band = (
    <div className="band">
      <div>
        <h2 className="band__title">{project.title}</h2>
        {project.location && <p className="band__sub">{project.location}</p>}
      </div>
      <span className="band__number">{number}</span>
    </div>
  );

  // 360-only project: full-width tour container
  if (project.category === 'tours') {
    return (
      <article className="slide" id={project.slug}>
        {band}
        <div className="slide__body">
          <TourPlayer url={project.tour360Url} title={project.title} poster={project.hero} />
          <p className="tour__hint">Click to start. Drag to look around, tap the circles to move through the space, use the thumbnails to jump between areas.</p>
        </div>
      </article>
    );
  }

  return (
    <article className="slide" id={project.slug}>
      {band}

      <div className="slide__body project">
        <aside className="project__side">
          <Img
            src={project.hero}
            alt={`${project.title}, ${project.location}`}
            className="project__hero"
            onClick={() => onOpen([{ src: project.hero, label: project.title }], 0)}
          />
          <Rule />
          <p className="project__text">{project.description}</p>
          <Rule />
        </aside>

        <div className="project__main">
          {tabs.length > 1 && (
            <div className="tabs" role="tablist">
              {tabs.map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}

          {tab === '3D renders' && (
            <div className="grid grid--renders">
              {renderItems.map((it, i) => (
                <figure key={it.src}>
                  <Img src={it.src} alt={`${project.title} render ${i + 1}`} onClick={() => onOpen(renderItems, i)} />
                </figure>
              ))}
            </div>
          )}

          {tab === 'Drawings' && (
            <div className="grid grid--drawings">
              {drawingItems.map((it, i) => (
                <figure key={it.src}>
                  <Img src={it.src} alt={it.label} onClick={() => onOpen(drawingItems, i)} />
                  <figcaption>{it.label}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {tab === '360° tour' && <TourPlayer url={project.tour360Url} title={project.title} poster={project.hero} />}
        </div>
      </div>
    </article>
  );
}
