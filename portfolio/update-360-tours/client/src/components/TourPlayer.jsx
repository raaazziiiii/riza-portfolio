import { useState } from 'react';
import Img from './Img.jsx';

// Click-to-start container. The Kuula viewer loads INSIDE this box (no redirect, no new tab).
export default function TourPlayer({ url, title, poster }) {
  const [on, setOn] = useState(false);

  if (on) {
    return (
      <div className="tour">
        <iframe
          title={`${title} 360 tour`}
          src={url}
          allow="fullscreen; accelerometer; gyroscope; magnetometer; vr; xr-spatial-tracking"
          allowFullScreen
        />
        <button className="tour__close" onClick={() => setOn(false)}>Close tour</button>
      </div>
    );
  }

  return (
    <div className="tour">
      <button className="tour__start" onClick={() => setOn(true)} aria-label={`Start the 360 degree tour of ${title}`}>
        <Img src={poster} alt="" className="tour__poster" />
        <span className="tour__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
        <span className="tour__label">Explore in 360°</span>
      </button>
    </div>
  );
}
