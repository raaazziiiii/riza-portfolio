import { useEffect, useMemo, useState } from 'react';
import Nav from './components/Nav.jsx';
import Cover from './components/Cover.jsx';
import Profile from './components/Profile.jsx';
import SectionIntro from './components/SectionIntro.jsx';
import ProjectSlide from './components/ProjectSlide.jsx';
import Lightbox from './components/Lightbox.jsx';

const SECTIONS = [
  {
    key: 'commercial',
    title: 'Selected Commercial Projects',
    contentsLabel: 'Commercial projects',
    blurb: ''
  },
  {
    key: 'residential',
    title: 'Residential Projects',
    contentsLabel: 'Residential projects',
    blurb:
      'A curated selection of 3D renderings that highlight the art of interior design through immersive, realistic visuals. This portfolio captures the essence of thoughtful design, blending aesthetics and functionality to bring unique spaces to life.'
  },
  {
    key: 'exterior',
    title: 'Exterior Design',
    contentsLabel: 'Exterior design',
    blurb: ''
  },
  {
    key: 'tours',
    title: '360° Virtual Tours',
    contentsLabel: '360° virtual tours',
    blurb: 'Step inside the designs. Start a tour, look around in every direction and move from room to room.'
  }
];

export default function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [box, setBox] = useState(null); // { items, index }

  useEffect(() => {
    Promise.all([fetch('/api/profile'), fetch('/api/projects')])
      .then(async ([p, pr]) => {
        if (!p.ok || !pr.ok) throw new Error('bad response');
        setProfile(await p.json());
        setProjects(await pr.json());
      })
      .catch(() => setError('Could not load the portfolio. Is the server running and the database seeded?'));
  }, []);

  const sections = useMemo(
    () =>
      SECTIONS.map((s) => ({
        ...s,
        projects: projects.filter((p) => p.category === s.key).sort((a, b) => a.order - b.order)
      })).filter((s) => s.projects.length),
    [projects]
  );

  if (error) return <p className="status">{error}</p>;
  if (!profile) return <p className="status">Loading…</p>;

  return (
    <>
      <Nav name={profile.name} />
      <Cover name={profile.name.toUpperCase()} />
      <main>
        <Profile profile={profile} sections={sections.map((s) => ({ ...s, count: s.projects.length }))} />
        {sections.map((s) => (
          <div key={s.key}>
            <SectionIntro section={s} projects={s.projects} />
            {s.projects.map((p, i) => (
              <ProjectSlide
                key={p.slug}
                project={p}
                number={String(i + 1).padStart(2, '0')}
                onOpen={(items, index) => setBox({ items, index })}
              />
            ))}
          </div>
        ))}
      </main>
      <footer className="footer">
        <p>{profile.name} · {profile.title}</p>
        <p>
          <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a> · {profile.contact.whatsapp} · {profile.contact.location}
        </p>
      </footer>
      {box && (
        <Lightbox items={box.items} index={box.index} onClose={() => setBox(null)} onChange={(index) => setBox({ ...box, index })} />
      )}
    </>
  );
}
