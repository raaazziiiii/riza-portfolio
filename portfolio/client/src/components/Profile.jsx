import Img from './Img.jsx';

export default function Profile({ profile, sections }) {
  const { name, title, about, summary, photo, contact, skills, experience, education } = profile;

  return (
    <>
      {/* Contents + professional summary (like pages 1) */}
      <section className="slide slide--paper glass" id="contents">
        <div className="slide__body contents">
          <div>
            <h2 className="h-underline">Content</h2>
            <ol className="contents__list">
              <li><a href="#profile">Personal information</a></li>
              {sections.map((s) => (
                <li key={s.key}>
                  <a href={`#${s.key}`}>{s.contentsLabel}</a>
                  <span>{s.count} {s.countLabel || (s.count === 1 ? 'project' : 'projects')}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="h-underline">Professional summary</h2>
            <p className="summary">{summary}</p>
            <Rule />
          </div>
        </div>
        <Dots />
      </section>

      {/* Personal information (like page 2) */}
      <section className="slide slide--paper glass" id="profile">
        <div className="slide__body profile">
          <div className="profile__id glass">
            <Img src={photo} alt={name} className="profile__photo" />
            <h2 className="profile__name pop-text">{name}</h2>
            <p className="profile__title">{title}</p>
            <p className="profile__about">{about}</p>
            <Rule />
            <h3 className="h-underline h-small" id="contact">Contact</h3>
            <p className="profile__contact">
              <a href={`mailto:${contact.email}`}>Email: {contact.email}</a>
              <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
                WhatsApp: {contact.whatsapp}
              </a>
              <span>{contact.location}</span>
            </p>
          </div>

          <div className="profile__col profile__col--skills">
            <h3 className="h-underline h-small">Skills</h3>
            <ul>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>

          <div className="profile__col">
            <h3 className="h-underline h-small">Work experience</h3>
            <ul className="exp">
              {experience.map((e) => (
                <li key={e.company + e.period}>
                  <strong>{e.company}</strong>
                  <em>{e.period}</em>
                  <span>{e.place}</span>
                </li>
              ))}
            </ul>
            <Rule />
            <h3 className="h-underline h-small">Education</h3>
            <ul className="exp exp--edu">
              {education.map((e) => (
                <li key={e.degree}>
                  <strong>{e.degree}</strong>
                  <span>{e.school}</span>
                  <span>{e.place}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function Rule() {
  return <div className="rule" aria-hidden="true" />;
}

export function Dots() {
  return <div className="dots" aria-hidden="true" />;
}
