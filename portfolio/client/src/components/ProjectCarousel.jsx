import { Children, useEffect, useRef, useState } from 'react';

export default function ProjectCarousel({ children, count, label, onActiveChange }) {
  const trackRef = useRef(null);
  const scrollFrameRef = useRef(0);
  const swipeTimerRef = useRef(0);
  const gestureRef = useRef(null);
  const suppressClickRef = useRef(false);
  const activeIndexRef = useRef(0);
  const [exitingIndex, setExitingIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => () => {
    if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current);
    if (swipeTimerRef.current) window.clearTimeout(swipeTimerRef.current);
  }, []);

  const setActiveCard = (index) => {
    const nextIndex = (index + count) % count;
    const previousIndex = activeIndexRef.current;
    if (nextIndex === previousIndex) return;

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
    onActiveChange?.(nextIndex, previousIndex);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' || !event.target.closest('.project-card')) return;
    if (event.isPrimary === false) return;
    const slide = event.target.closest('.project-carousel__slide');
    if (!slide || Number(slide.dataset.index) !== activeIndexRef.current) return;

    gestureRef.current = {
      pointerId: event.pointerId,
      slide,
      startX: event.clientX,
      startY: event.clientY,
      startTime: performance.now(),
      deltaX: 0,
      dragging: false
    };
  };

  const handlePointerMove = (event) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    if (!gesture.dragging && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
      gesture.dragging = true;
      gesture.slide.classList.add('is-dragging');
    }

    if (!gesture.dragging) return;
    gesture.deltaX = deltaX;
    gesture.slide.style.setProperty('--deck-drag-x', `${deltaX}px`);
    gesture.slide.style.setProperty('--deck-rotate', `${Math.max(-8, Math.min(8, deltaX / 24))}deg`);
  };

  const finishPointerGesture = (event, cancelled = false) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    gestureRef.current = null;

    if (!gesture.dragging) return;

    const elapsed = Math.max(performance.now() - gesture.startTime, 1);
    const velocity = Math.abs(gesture.deltaX) / elapsed;
    const shouldAdvance = !cancelled
      && (Math.abs(gesture.deltaX) > 64 || (Math.abs(gesture.deltaX) > 32 && velocity > 0.5));
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 500);

    if (shouldAdvance) {
      gesture.slide.classList.add('is-exiting');
      window.requestAnimationFrame(() => {
        gesture.slide.style.setProperty(
          '--deck-drag-x',
          `${gesture.deltaX < 0 ? -110 : 110}vw`
        );
      });
      setExitingIndex(activeIndexRef.current);
      swipeTimerRef.current = window.setTimeout(() => {
        gesture.slide.classList.remove('is-dragging', 'is-exiting');
        gesture.slide.style.removeProperty('--deck-drag-x');
        gesture.slide.style.removeProperty('--deck-rotate');
        setExitingIndex(null);
        setActiveCard(activeIndexRef.current + (gesture.deltaX < 0 ? 1 : -1));
      }, 240);
    } else {
      gesture.slide.classList.remove('is-dragging');
      gesture.slide.style.removeProperty('--deck-drag-x');
      gesture.slide.style.removeProperty('--deck-rotate');
    }
  };

  const handleClickCapture = (event) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
      return;
    }
    if (!window.matchMedia('(max-width: 700px), (pointer: coarse)').matches) return;

    const slide = event.target.closest('.project-carousel__slide');
    if (!slide || !event.target.closest('.project-card')) return;

    const index = Number(slide.dataset.index);
    if (index === activeIndexRef.current) return;

    event.preventDefault();
    event.stopPropagation();
    setActiveCard(index);
  };

  const updateActiveIndex = () => {
    if (scrollFrameRef.current) return;

    scrollFrameRef.current = window.requestAnimationFrame(() => {
      scrollFrameRef.current = 0;
      const track = trackRef.current;
      if (!track) return;

      const cards = Array.from(track.children);
      if (!cards.length) return;

      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      const centers = cards.map((card) => {
        const bounds = card.getBoundingClientRect();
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
  };

  const scrollToCard = (index) => {
    if (window.matchMedia('(max-width: 700px), (pointer: coarse)').matches) {
      if (swipeTimerRef.current) window.clearTimeout(swipeTimerRef.current);
      setExitingIndex(null);
      setActiveCard(index);
      return;
    }

    const track = trackRef.current;
    const card = track?.children[index];
    if (!track || !card) return;

    const trackBounds = track.getBoundingClientRect();
    const cardBounds = card.getBoundingClientRect();
    const left = track.scrollLeft
      + cardBounds.left
      - trackBounds.left
      - (track.clientWidth - card.offsetWidth) / 2;

    track.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };

  return (
    <div className="project-carousel">
      <div
        className="project-carousel__track"
        ref={trackRef}
        onScroll={updateActiveIndex}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerGesture}
        onPointerCancel={(event) => finishPointerGesture(event, true)}
        onClickCapture={handleClickCapture}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${label} projects`}
      >
        {Children.toArray(children).map((child, index) => (
          <div
            className={`project-carousel__slide${index === activeIndex ? ' is-active' : ''}${index === exitingIndex ? ' is-exiting' : ''}`}
            key={child.key}
            data-index={index}
            data-stack-position={(index - activeIndex + count) % count}
            style={{ '--deck-layer': count - (index - activeIndex + count) % count }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
          >
            {child}
          </div>
        ))}
      </div>
      {count > 1 && (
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
      )}
      <p className="project-carousel__hint" aria-hidden="true">Swipe to explore</p>
    </div>
  );
}
