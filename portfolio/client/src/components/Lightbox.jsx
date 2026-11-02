import { useEffect } from 'react';

export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];
  const many = items.length > 1;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && many) onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft' && many) onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, items.length, many, onClose, onChange]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button className="lightbox__close" onClick={onClose} aria-label="Close">×</button>
      {many && (
        <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous"
          onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }}>‹</button>
      )}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.label || ''} />
        <figcaption>{item.label}{many && <span> {index + 1} / {items.length}</span>}</figcaption>
      </figure>
      {many && (
        <button className="lightbox__nav lightbox__nav--next" aria-label="Next"
          onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }}>›</button>
      )}
    </div>
  );
}
