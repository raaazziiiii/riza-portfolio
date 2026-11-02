import { useEffect } from 'react';

export default function useGlassLight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return undefined;

    const onPointerMove = (event) => {
      const element = event.target.closest?.('.glass');
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      element.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
      element.style.setProperty('--my', `${event.clientY - bounds.top}px`);
    };

    window.addEventListener('pointermove', onPointerMove);
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);
}
