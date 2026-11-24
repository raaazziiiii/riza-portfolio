import { useEffect, useMemo, useState } from 'react';
import Nav from './components/Nav.jsx';
import Cover from './components/Cover.jsx';
import Intro from './components/Intro.jsx';
import Profile from './components/Profile.jsx';
import SectionIntro from './components/SectionIntro.jsx';
import ProjectSlide from './components/ProjectSlide.jsx';
import ProjectCarousel from './components/ProjectCarousel.jsx';
import VirtualToursSection from './components/VirtualToursSection.jsx';
import Lightbox from './components/Lightbox.jsx';
import useGlassLight from './hooks/useGlassLight.js';
import { PORTFOLIO_PROJECTS, SECTION_IMAGES, VIRTUAL_TOURS } from '../../shared/portfolio-content.mjs';
import { applyProfileUpdates } from '../../shared/profile-updates.mjs';

const API = import.meta.env.PROD ? 'https://riza-portfolio.onrender.com' : '';
const FEATURED_PROJECT_SLUGS = [
  'sarooj-oasis',
  'bimmah-sinkhole-concept',
  'concept-design-oman'
];
const FEATURED_SECTION = {
  key: 'featured-projects',
  title: 'Featured Projects',
  contentsLabel: 'Featured Projects',
  blurb: 'A curated collection of residential, landscape, and hospitality concepts shaped by place and experience.'
};
const SECTIONS = [
  {
    key: 'residential',
    title: 'Residential Design',
    contentsLabel: 'Residential design',
    image: SECTION_IMAGES.residential,
    blurb:
      'A curated selection of 3D renderings that highlight the art of interior design through immersive, realistic visuals. This portfolio captures the essence of thoughtful design, blending aesthetics and functionality to bring unique spaces to life.'
  },
  {
    key: 'commercial',
    title: 'Commercial Project',
    contentsLabel: 'Commercial projects',
    image: SECTION_IMAGES.commercial,
    blurb: ''
  },
  {
    key: 'exterior',
    title: 'Exterior Design',
    contentsLabel: 'Exterior design',
    image: SECTION_IMAGES.exterior,
    blurb: ''
  }
];

export default function App() {
  useGlassLight();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [box, setBox] = useState(null); // { items, index }
  const [expandedProjects, setExpandedProjects] = useState(() => new Set());
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    fetch(`${API}/api/profile`)
      .then(async (p) => {
        if (!p.ok) throw new Error('bad response');
        setProfile(applyProfileUpdates(await p.json()));
      })
      .catch(() => setError('Could not load the portfolio profile. Is the server running and the database available?'));
  }, []);

  const { featuredProjects, sections } = useMemo(() => {
    const featuredProjects = FEATURED_PROJECT_SLUGS
      .map((slug) => PORTFOLIO_PROJECTS.find((project) => project.slug === slug))
      .filter(Boolean);
    const featuredSlugs = new Set(FEATURED_PROJECT_SLUGS);
    const projects = PORTFOLIO_PROJECTS.flatMap((project) => {
      if (project.slug !== 'exterior-design-bahrain') return [project];

      const numerals = ['I', 'II', 'III', 'IV'];
      return project.designSets.map((villa, index) => ({
        ...project,
        slug: `exterior-villa-${numerals[index].toLowerCase()}-bahrain`,
        order: project.order + index,
        pageNumber: villa.pageNumber,
        title: villa.title,
        cardNumeral: numerals[index],
        renders: villa.renders,
        drawings: villa.drawings,
        designSets: []
      }));
    });
    const sections = SECTIONS.map((section) => ({
      ...section,
      projects: projects
        .filter((project) => project.category === section.key && !featuredSlugs.has(project.slug))
        .sort((a, b) => a.order - b.order)
    })).filter((section) => section.projects.length);

    return { featuredProjects, sections };
  }, []);

  if (error) return <p className="status">{error}</p>;
  if (!profile) return <p className="status">Loading…</p>;

  return (
    <>
      <Nav
        name={profile.name}
        theme={theme}
        onToggleTheme={() => {
          setExpandedProjects(new Set());
          setTheme((current) => current === 'dark' ? 'light' : 'dark');
        }}
      />
      <Cover name={profile.name} title={profile.title} />
      <Intro theme={theme} />
      <main>
        <Profile
          profile={profile}
          sections={[FEATURED_SECTION, { key: 'virtual-tours', contentsLabel: '360° Virtual Tours' }, ...sections]}
        />
        <SectionIntro
          section={{ ...FEATURED_SECTION, image: featuredProjects[0]?.hero }}
          projects={featuredProjects}
          imageDesktopOnly
          onOpenProject={(slug) => {
            setExpandedProjects((current) => new Set(current).add(slug));
          }}
        />
        <ProjectCarousel
          count={featuredProjects.length}
          label={FEATURED_SECTION.title}
          onActiveChange={(index, previousIndex) => {
            const previousProject = featuredProjects[previousIndex];
            const nextProject = featuredProjects[index];
            if (!previousProject || !nextProject) return;

            setExpandedProjects((current) => {
              if (!current.has(previousProject.slug) || previousProject.slug === nextProject.slug) return current;

              const next = new Set(current);
              next.delete(previousProject.slug);
              next.add(nextProject.slug);
              return next;
            });
          }}
        >
          {featuredProjects.map((project, index) => (
            <ProjectSlide
              key={project.slug}
              project={project}
              isExpanded={expandedProjects.has(project.slug)}
              animationDelay={`${index * 70}ms`}
              onToggle={() => {
                setExpandedProjects((current) => {
                  const next = new Set(current);
                  if (next.has(project.slug)) next.delete(project.slug);
                  else next.add(project.slug);
                  return next;
                });
              }}
              onOpen={(items, itemIndex) => setBox({ items, index: itemIndex })}
            />
          ))}
        </ProjectCarousel>
        <VirtualToursSection tours={VIRTUAL_TOURS} />
        {sections.map((s) => (
          <div key={s.key}>
            <SectionIntro
              section={{
                ...s,
                image: s.key === 'exterior' ? s.projects[0]?.renders?.[0] : s.image
              }}
              projects={s.projects}
              imageDesktopOnly={s.key === 'exterior'}
              onOpenProject={(slug) => {
                setExpandedProjects((current) => new Set(current).add(slug));
              }}
            />
            <ProjectCarousel
              count={s.projects.length}
              label={s.title}
              onActiveChange={(index, previousIndex) => {
                const previousProject = s.projects[previousIndex];
                const nextProject = s.projects[index];
                if (!previousProject || !nextProject) return;

                setExpandedProjects((current) => {
                  if (!current.has(previousProject.slug) || previousProject.slug === nextProject.slug) return current;

                  const next = new Set(current);
                  next.delete(previousProject.slug);
                  next.add(nextProject.slug);
                  return next;
                });
              }}
            >
              {s.projects.map((p, index) => (
                <ProjectSlide
                  key={p.slug}
                  project={p}
                  isExpanded={expandedProjects.has(p.slug)}
                  animationDelay={`${Math.min(index, 8) * 70}ms`}
                  onToggle={() => {
                    setExpandedProjects((current) => {
                      const next = new Set(current);
                      if (next.has(p.slug)) next.delete(p.slug);
                      else next.add(p.slug);
                      return next;
                    });
                  }}
                  onOpen={(items, itemIndex) => setBox({ items, index: itemIndex })}
                />
              ))}
            </ProjectCarousel>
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
