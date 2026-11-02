import { useEffect, useState } from 'react';

const links = [
  ['profile', 'Profile'],
  ['commercial', 'Commercial'],
  ['residential', 'Residential'],
  ['exterior', 'Exterior'],
  ['tours', '360° Tours'],
  ['contact', 'Contact']
];

export default function Nav({ name }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <a href="#top" className="nav__brand">{name}</a>
      <nav aria-label="Sections">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
