import { useState } from 'react';
import Img from './Img.jsx';
import { Rule } from './Profile.jsx';

export default function ProjectSlide({ project, number, onOpen }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSceneGalleryOpen, setIsSceneGalleryOpen] = useState(false);
  const renderItems = (project.renders || []).map((src) => ({ src, label: '' }));
  const drawingItems = project.drawings || [];
  const sceneItems = project.scenes || [];
  const sceneGallery = project.sceneGallery || {
    eyebrow: 'Landscape study · Oman',
    title: 'A retreat shaped by the land',
    intro: 'A closer look at the resort woven into Salalah’s hillside — from sweeping aerial views to the quiet details of its landscape.'
  };

  return (
    <article className="project-entry" id={project.slug}>
      <button
        className="project-card glass"
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`${project.slug}-details`}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <span className="project-card__copy">
          <span className="project-card__title">{project.title}</span>
          <span className="project-card__location">{project.location}</span>
        </span>
        <span className="project-card__number">{number}</span>
        <span className="project-card__toggle" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
      </button>

      {isExpanded && (
        <div className={`project-expanded glass${sceneItems.length ? ' project-expanded--scenes' : ''}`} id={`${project.slug}-details`}>
          <div className="band">
            <div>
              <h2 className="band__title">{project.title}</h2>
              <p className="band__sub">{project.location}</p>
            </div>
            <span className="band__number">{number}</span>
          </div>

          <div className="slide__body project">
            <aside className="project__side">
              <Img
                src={project.hero}
                alt={`${project.title}, ${project.location}`}
                className="project__hero"
                onClick={() => onOpen([{ src: project.hero, label: project.title }], 0)}
              />
              {project.description && (
                <>
                  <Rule />
                  <p className="project__text">{project.description}</p>
                  <Rule />
                </>
              )}
            </aside>

            {sceneItems.length > 0 && (
              <section className="scene-gallery" aria-labelledby={`${project.slug}-scene-title`}>
                <div className="scene-gallery__heading">
                  <div>
                    <p className="scene-gallery__eyebrow">{sceneGallery.eyebrow}</p>
                    <h3 id={`${project.slug}-scene-title`}>{sceneGallery.title}</h3>
                  </div>
                  <p className="scene-gallery__intro">{sceneGallery.intro}</p>
                </div>

                <div className="scene-gallery__mosaic">
                  {sceneItems.slice(0, 4).map((item, index) => (
                    <figure className={`scene-gallery__tile glass${index === 0 ? ' scene-gallery__tile--feature' : ''}`} key={item.src}>
                      <button
                        className="scene-gallery__image-button"
                        type="button"
                        aria-label={`View ${item.label}`}
                        onClick={() => onOpen(sceneItems, index)}
                      >
                        <Img src={item.src} alt={item.label} className="scene-gallery__image" />
                        <span className="scene-gallery__caption">
                          <span>{item.label}</span>
                          <span className="scene-gallery__zoom" aria-hidden="true">↗</span>
                        </span>
                      </button>
                    </figure>
                  ))}
                </div>

                {sceneItems.length > 4 && (
                  <>
                    <button
                      className="scene-gallery__toggle"
                      type="button"
                      aria-expanded={isSceneGalleryOpen}
                      aria-controls={`${project.slug}-scenes`}
                      onClick={() => setIsSceneGalleryOpen((open) => !open)}
                    >
                      <span>{isSceneGalleryOpen ? 'Show fewer scenes' : 'Explore all scenes'}</span>
                      <span className="scene-gallery__count">{sceneItems.length} views</span>
                      <span className="scene-gallery__arrow" aria-hidden="true">{isSceneGalleryOpen ? '−' : '↗'}</span>
                    </button>

                    {isSceneGalleryOpen && (
                      <div className="scene-gallery__archive" id={`${project.slug}-scenes`}>
                        {sceneItems.slice(4).map((item, index) => (
                          <figure className="scene-gallery__tile glass" key={item.src}>
                            <button
                              className="scene-gallery__image-button"
                              type="button"
                              aria-label={`View ${item.label}`}
                              onClick={() => onOpen(sceneItems, index + 4)}
                            >
                              <Img src={item.src} alt={item.label} className="scene-gallery__image" />
                              <span className="scene-gallery__caption">
                                <span>{item.label}</span>
                                <span className="scene-gallery__zoom" aria-hidden="true">↗</span>
                              </span>
                            </button>
                          </figure>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </section>
            )}

            <div className="project__main">
              {renderItems.length > 0 && (
                <section className="project__group">
                  <h3 className="h-underline h-small">3D renders</h3>
                  <div className="grid grid--renders">
                    {renderItems.map((it, i) => (
                      <figure className="glass" key={it.src}>
                        <Img src={it.src} alt={`${project.title} render ${i + 1}`} onClick={() => onOpen(renderItems, i)} />
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {drawingItems.length > 0 && (
                <section className="project__group">
                  <h3 className="h-underline h-small">Plans and drawings</h3>
                  <div className="grid grid--drawings">
                    {drawingItems.map((it, i) => (
                      <figure className="glass" key={it.src}>
                        <Img src={it.src} alt={it.label} onClick={() => onOpen(drawingItems, i)} />
                        <figcaption>{it.label}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
              {project.tour360Url && (
                <section className="project__group">
                  <h3 className="h-underline h-small">360° tour</h3>
                  <div className="tour">
                    <iframe
                      title={`${project.title} 360 tour`}
                      src={project.tour360Url}
                      loading="lazy"
                      allow="fullscreen; accelerometer; gyroscope; magnetometer; xr-spatial-tracking"
                    />
                  </div>
                </section>
              )}
            </div>

          </div>
        </div>
      )}
    </article>
  );
}
