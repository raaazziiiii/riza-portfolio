import { useState } from 'react';

// Shows the image. If the file is not in /public/images yet, shows a clear placeholder instead of a broken icon.
export default function Img({ src, alt = '', className = '', onClick }) {
  const [bad, setBad] = useState(false);

  if (!src || bad) {
    return (
      <div className={`img-missing ${className}`}>
        <span>Image not added yet</span>
        <code>{src}</code>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onClick={onClick} onError={() => setBad(true)} />;
}
