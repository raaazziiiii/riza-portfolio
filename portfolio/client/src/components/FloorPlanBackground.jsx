import './FloorPlanBackground.css';

export default function FloorPlanBackground() {
  return (
    <div className="floor-plan-bg" aria-hidden="true">
      <svg className="floor-plan-bg__desktop" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <rect className="floor-plan-bg__paper" width="1600" height="900" />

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
      <svg className="floor-plan-bg__mobile" viewBox="0 0 430 932" preserveAspectRatio="xMidYMid slice">
        <rect className="floor-plan-bg__paper" width="430" height="932" />

        <g className="floor-plan-bg__drawing">
          <path pathLength="1" d="M34 118H264V260H396V782H34V496H34Z" />
          <path pathLength="1" d="M34 328H168M168 118V328H264M168 328V496H396M264 260V450H396M264 450V782M34 650H168V782" />
          <path pathLength="1" d="M168 328A72 72 0 0 0 240 256M264 450A68 68 0 0 1 332 518M168 496A70 70 0 0 1 98 566" />
          <circle pathLength="1" cx="118" cy="215" r="44" />
          <path pathLength="1" d="M91 215H145M118 188V242M288 555H365V640H288Z" />
          <path pathLength="1" d="M272 539V656M381 539V656M272 539H381M272 656H381" />
          <path pathLength="1" d="M70 696H132V742H70ZM70 678V760M132 678V760M56 678H146M56 760H146" />
          <path pathLength="1" d="M311 105H369M311 117H369M311 105V117M369 105V117M72 92V118M84 92V118M72 92H84M72 782V812M84 782V812M72 812H84" />
          <path pathLength="1" d="M341 92V130M326 111H356M93 316V340M82 328H104M250 438V462M238 450H262" />
        </g>
      </svg>
    </div>
  );
}
