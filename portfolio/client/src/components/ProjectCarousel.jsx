import { Children, useRef, useState } from 'react';

export default function ProjectCarousel({ children, count, label }) {
  const trackRef = useRef(null);
  const touchRef = useRef(null);
  const suppressClickRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleTouchStart = (event) => {
    if (!event.target.closest('.project-card')) return;
    if (event.touches.length !== 1) return;

    const touch = event.touches[0];
    touchRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      scrollLeft: trackRef.current.scrollLeft,
      isDragging: false
    };
  };

  const handleTouchMove = (event) => {
    const touchStart = touchRef.current;
    const track = trackRef.current;
    if (!touchStart || !track || event.touches.length !== 1) return;

    const touch = event.touches[0];
    const deltaX = touch.clientX - touchStart.startX;
    const deltaY = touch.clientY - touchStart.startY;
    if (!touchStart.isDragging && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
      touchStart.isDragging = true;
      track.classList.add('is-dragging');
    }

    if (touchStart.isDragging) {
      track.scrollLeft = touchStart.scrollLeft - deltaX;
    }
  };

  const handleTouchEnd = () => {
    const touchStart = touchRef.current;
    const track = trackRef.current;
    if (!touchStart) return;

    if (touchStart.isDragging) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 500);
      window.requestAnimationFrame(() => track?.classList.remove('is-dragging'));
    }
    touchRef.current = null;
  };

  const updateActiveIndex = () => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children);
    if (!cards.length) return;

    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    const closestIndex = cards.reduce((closest, card, index) => {
      const center = card.getBoundingClientRect().left + card.offsetWidth / 2;
      const closestCenter = cards[closest].getBoundingClientRect().left + cards[closest].offsetWidth / 2;
      return Math.abs(center - trackCenter) < Math.abs(closestCenter - trackCenter)
        ? index
        : closest;
    }, 0);

    setActiveIndex((current) => current === closestIndex ? current : closestIndex);
  };

  const scrollToCard = (index) => {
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
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onClickCapture={(event) => {
          if (!suppressClickRef.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClickRef.current = false;
        }}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${label} projects`}
      >
        {Children.toArray(children).map((child, index) => (
          <div
            className="project-carousel__slide"
            key={child.key}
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
