import { useEffect, useState } from 'react';
import Img from './Img.jsx';
import { Rule } from './Profile.jsx';

const RESIDENTIAL_NUMERALS = ['I', 'II', 'III', 'IV', 'V'];

export default function ProjectSlide({ project, onOpen, isExpanded, onToggle, animationDelay }) {
  const [isSceneGalleryOpen, setIsSceneGalleryOpen] = useState(false);
  const [isTouchLayout, setIsTouchLayout] = useState(
    () => window.matchMedia('(max-width: 700px), (pointer: coarse)').matches
  );
  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px), (pointer: coarse)');
    const updateTouchLayout = (event) => setIsTouchLayout(event.matches);
    media.addEventListener('change', updateTouchLayout);
    return () => media.removeEventListener('change', updateTouchLayout);
  }, []);

  const romanNumeral = project.cardNumeral || (
    project.category === 'residential' && project.order > 1
      ? RESIDENTIAL_NUMERALS[project.order - 2]
      : null
  );
  const renderItems = (project.renders || []).map((src) => ({ src, label: '' }));
  const drawingItems = project.drawings || [];
  const designSets = project.designSets || [];
  const sceneItems = project.scenes || [];
  const previewImage = project.hero
    || renderItems[0]?.src
    || sceneItems[0]?.src
    || designSets[0]?.renders?.[0]
    || designSets[0]?.renderGroups?.[0]?.renders?.[0];
  const sceneGallery = project.sceneGallery || {
    eyebrow: 'Landscape study · Oman',
    title: 'A retreat shaped by the land',
    intro: 'A closer look at the resort woven into Salalah’s hillside — from sweeping aerial views to the quiet details of its landscape.'
  };

  return (
    <article className="project-entry" id={project.slug} style={{ animationDelay }}>
      <button
        className={`project-card glass${romanNumeral ? ' project-card--residential' : ''}${previewImage ? ' project-card--has-preview' : ''}`}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`${project.slug}-details`}
        onClick={onToggle}
      >
        {previewImage && (
          <span className="project-card__preview" aria-hidden="true">
            <img src={previewImage} alt="" loading="lazy" decoding="async" />
          </span>
        )}
        {romanNumeral && <span className="project-card__numeral">{romanNumeral}</span>}
        <span className="project-card__copy">
          <span className="project-card__title">{project.title}</span>
          <span className="project-card__location">{project.location}</span>
        </span>
        <span className="project-card__toggle" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
      </button>

      <div
        className={`project-details${isExpanded ? ' project-details--expanded' : ''}`}
        id={`${project.slug}-details`}
        aria-hidden={!isExpanded}
      >
        <div className="project-details__inner">
        {(!isTouchLayout || isExpanded) && (
        <div className={`project-expanded glass${sceneItems.length ? ' project-expanded--scenes' : ''}${designSets.length ? ' project-expanded--design-sets' : ''}`}>
          <div className="band">
            <div>
              <h2 className="band__title">
                {project.title}
              </h2>
              <p className="band__sub">{project.location}</p>
            </div>
          </div>

          <div className="slide__body project">
            <aside className="project__side">
              {project.hero && (
                <Img
                  src={project.hero}
                  alt={`${project.title}, ${project.location}`}
                  className="project__hero"
                  onClick={() => onOpen([{ src: project.hero, label: project.title }], 0)}
                />
              )}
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
              {designSets.map((set) => {
                const renderGroups = set.renderGroups || (
                  set.renders.length > 0
                    ? [{ title: '3D renders', renders: set.renders }]
                    : []
                );
                return (
                  <section className="exterior-design-set" key={set.title}>
                    <h3 className="h-underline h-small">
                      {set.title}
                    </h3>
                    <div className="exterior-design-set__groups">
                      {renderGroups.map((group) => {
                        const groupItems = group.renders.map((src) => ({ src, label: group.title }));
                        return (
                          <section className="project__group" key={group.title}>
                            <h4 className="h-underline h-small">{group.title}</h4>
                            <div className="grid grid--renders">
                              {groupItems.map((item, index) => (
                                <figure className="glass" key={item.src}>
                                  <Img
                                    src={item.src}
                                    alt={`${set.title}: ${group.title} ${index + 1}`}
                                    onClick={() => onOpen(groupItems, index)}
                                  />
                                </figure>
                              ))}
                            </div>
                          </section>
                        );
                      })}
                      {set.drawings.length > 0 && (
                        <section className="project__group">
                          <h4 className="h-underline h-small">Floor plan</h4>
                          <div className="grid grid--drawings">
                            {set.drawings.map((item, index) => (
                              <figure className="glass" key={item.src}>
                                <Img
                                  src={item.src}
                                  alt={`${set.title} ${item.label}`}
                                  onClick={() => onOpen(set.drawings, index)}
                                />
                                <figcaption>{item.label}</figcaption>
                              </figure>
                            ))}
                          </div>
                        </section>
                      )}
                    </div>
                  </section>
                );
              })}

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
                  <h3 className="h-underline h-small">Floor plan</h3>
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
        </div>
      </div>
    </article>
  );
}
