export default function DecorativeIllustration({ type, className = '' }) {
  if (type === 'plant') {
    return (
      <svg
        className={`intro__decoration intro__decoration--plant ${className}`}
        viewBox="0 0 100 150"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <g className="intro__decoration-lines">
          <path d="M50 104V35M50 64C35 57 29 46 30 32C43 38 50 48 50 64ZM50 77C65 71 74 59 76 43C61 48 52 59 50 77ZM49 51C38 41 36 29 40 16C51 25 54 37 49 51ZM52 91C65 86 70 78 71 68" />
          <path d="M25 105H75L69 140H31L25 105ZM23 99H77V105H23Z" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={`intro__decoration intro__decoration--lamp ${className}`}
      viewBox="0 0 100 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="intro__decoration-lines">
        <path d="M31 19H68L79 52H20L31 19ZM49.5 52V137M46 59C51 63 56 63 61 59M35 145C43 138 61 138 69 145C60 151 44 151 35 145Z" />
      </g>
    </svg>
  );
}
