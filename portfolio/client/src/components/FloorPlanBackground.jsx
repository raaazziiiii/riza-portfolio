import './FloorPlanBackground.css';

export default function FloorPlanBackground() {
  return (
    <div className="floor-plan-bg" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="floor-plan-grid" className="floor-plan-bg__small-pattern" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M50 0H0V50" />
          </pattern>
          <pattern id="floor-plan-major-grid" className="floor-plan-bg__major-pattern" width="250" height="250" patternUnits="userSpaceOnUse">
            <path d="M250 0H0V250" />
          </pattern>
        </defs>
        <rect className="floor-plan-bg__paper" width="1600" height="900" />
        <rect className="floor-plan-bg__grid" width="1600" height="900" fill="url(#floor-plan-grid)" />
        <rect className="floor-plan-bg__major-grid" width="1600" height="900" fill="url(#floor-plan-major-grid)" />

        <g className="floor-plan-bg__drawing">
          <path pathLength="1" d="M115 145H760V315H1040V770H155V610H115Z" />
          <path pathLength="1" d="M115 365H370M520 145V365H760M520 315V520H1040M370 365V610H155M760 520V770" />
          <path pathLength="1" d="M370 365A90 90 0 0 0 460 275M520 365A82 82 0 0 1 602 447M760 315A88 88 0 0 1 848 403M370 520A90 90 0 0 1 280 610" />
          <circle pathLength="1" cx="642" cy="248" r="52" />
          <path pathLength="1" d="M610 248H674M642 216V280M850 575H960V685H850Z" />
          <path pathLength="1" d="M825 550V710M985 550V710M825 550H985M825 710H985" />
          <path pathLength="1" d="M205 685H300V735H205ZM205 660V760M300 660V760M180 660H325M180 760H325" />
          <path pathLength="1" d="M1080 190H1190M1080 205H1190M1080 190V205M1190 190V205M240 110V145M255 110V145M240 110H255M240 770V805M255 770V805M240 805H255" />
          <path pathLength="1" d="M1130 175V220M1115 197H1145M325 355V375M315 365H335M735 505V535M725 520H745" />
        </g>
      </svg>
    </div>
  );
}
