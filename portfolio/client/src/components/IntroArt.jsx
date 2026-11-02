import './IntroArt.css';

export default function IntroArt({ theme }) {
  return (
    <div className={`ia${theme === 'dark' ? ' ia--dark' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <circle className="ia-fill" cx="560" cy="500" r="230" />
        <circle className="ia-ring" cx="530" cy="470" r="230" pathLength="1" />
        <line className="ia-line" x1="0" y1="720" x2="1000" y2="720" pathLength="1" />
      </svg>
    </div>
  );
}
