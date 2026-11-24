import { Children, useEffect, useRef, useState } from 'react';

const MOBILE_CAROUSEL = '(max-width: 700px), (pointer: coarse)';

export default function ProjectCarousel({ children, count, label, onActiveChange, id }) {
  const trackRef = useRef(null);
  const scrollFrameRef = useRef(0);
  const scrollEndTimerRef = useRef(0);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => () => {
    if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current);
    if (scrollEndTimerRef.current) window.clearTimeout(scrollEndTimerRef.current);
  }, []);

  const setActiveCard = (index) => {
    const nextIndex = (index + count) % count;
    const previousIndex = activeIndexRef.current;
    if (nextIndex === previousIndex) return;

    const track = trackRef.current;
    const previousCard = track?.querySelector(`[data-index="${previousIndex}"] .project-card`);
    const wasExpanded = previousCard?.getAttribute('aria-expanded') === 'true';

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
    onActiveChange?.(nextIndex, previousIndex);

    if (wasExpanded && window.matchMedia(MOBILE_CAROUSEL).matches) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const nextCard = trackRef.current
            ?.querySelector(`[data-index="${nextIndex}"] .project-card`);
          if (!nextCard) return;

          const top = nextCard.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
        });
      });
    }
  };

  const updateActiveIndex = () => {
    if (scrollEndTimerRef.current) window.clearTimeout(scrollEndTimerRef.current);
    scrollEndTimerRef.current = window.setTimeout(() => {
      if (scrollFrameRef.current) return;
      scrollFrameRef.current = window.requestAnimationFrame(() => {
        scrollFrameRef.current = 0;
        const track = trackRef.current;
        if (!track) return;

        const slides = Array.from(track.children);
        if (!slides.length) return;

        const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
        const centers = slides.map((slide) => {
          const bounds = slide.getBoundingClientRect();
          return bounds.left + bounds.width / 2;
        });
        const closestIndex = centers.reduce(
          (closest, center, index) => Math.abs(center - trackCenter) < Math.abs(centers[closest] - trackCenter)
            ? index
            : closest,
          0
        );

        setActiveCard(closestIndex);
      });
    }, 100);
  };

  const scrollToCard = (index) => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!track || !slide) return;

    const trackBounds = track.getBoundingClientRect();
    const slideBounds = slide.getBoundingClientRect();
    const left = track.scrollLeft
      + slideBounds.left
      - trackBounds.left
      - (track.clientWidth - slide.offsetWidth) / 2;

    track.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };

  const handleClickCapture = (event) => {
    if (!window.matchMedia(MOBILE_CAROUSEL).matches) return;

    const slide = event.target.closest('.project-carousel__slide');
    if (!slide || !event.target.closest('.project-card')) return;

    const index = Number(slide.dataset.index);
    if (index === activeIndexRef.current) return;

    event.preventDefault();
    event.stopPropagation();
    scrollToCard(index);
  };

  return (
    <div className="project-carousel" id={id}>
      <div
        className="project-carousel__track"
        ref={trackRef}
        onScroll={updateActiveIndex}
        onClickCapture={handleClickCapture}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${label} projects`}
      >
        {Children.toArray(children).map((child, index) => (
          <div
            className={`project-carousel__slide${index === activeIndex ? ' is-active' : ''}`}
            key={child.key}
            data-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
          >
            {child}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <div className="project-carousel__pagination" role="group" aria-label="Choose a project">
            {Array.from({ length: count }, (_, index) => (
              <button
                className={`project-carousel__dot${index === activeIndex ? ' is-active' : ''}`}
                key={index}
                type="button"
                aria-label={`Show project ${index + 1} of ${count}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => scrollToCard(index)}
              />
            ))}
          </div>
          <p className="project-carousel__hint" aria-hidden="true">Swipe to explore</p>
        </>
      )}
    </div>
  );
}
