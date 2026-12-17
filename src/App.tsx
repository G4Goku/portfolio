import Chat from './components/Chat'
import CopyEmail from './components/CopyEmail'
import {
  education,
  experience,
  featuredProject,
  learning,
  otherProjects,
  profile,
  skills,
  spokenLanguages,
} from './content'

const year = new Date().getFullYear()

const nav = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

function Stack({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="stack" aria-label={label}>
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <div className="wrap topbar__inner">
          <a className="topbar__name" href="#top">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            <ul className="topbar__links">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="btn btn--small" href={profile.resume} download>
            Résumé
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero wrap" id="top">
          <div className="hero__text">
            <h1 className="hero__name">{profile.name}</h1>
            <p className="hero__headline">{profile.headline}</p>
            <p className="hero__intro">{profile.intro}</p>
            <div className="hero__actions">
              <a className="btn" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="btn btn--ghost" href={profile.resume} download>
                Download résumé (PDF)
              </a>
            </div>
            <p className="hero__meta">
              <span>{profile.location}</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
          <div className="hero__chat">
            <Chat />
          </div>
        </section>

        {/* Work */}
        <section className="section wrap" id="work" aria-labelledby="work-title">
          <div className="section__aside">
            <h2 id="work-title">Selected work</h2>
            <p>Production products I built and maintained.</p>
          </div>

          <div className="section__main">
            <article className="feature">
              <header className="feature__head">
                <h3 className="feature__name">{featuredProject.name}</h3>
                <p className="feature__kind">{featuredProject.kind}</p>
                <p className="role-tag">{featuredProject.role}</p>
              </header>
              <p className="feature__summary">{featuredProject.summary}</p>
              <dl className="feature__grid">
                {featuredProject.features.map((f) => (
                  <div key={f.title} className="feature__item">
                    <dt>{f.title}</dt>
                    <dd>{f.detail}</dd>
                  </div>
                ))}
              </dl>
              <Stack items={featuredProject.stack} label={`${featuredProject.name} tech stack`} />
            </article>

            <div className="projects">
              {otherProjects.map((p) => (
                <article key={p.name} className="project">
                  <header>
                    <h3 className="project__name">{p.name}</h3>
                    <p className="project__kind">{p.kind}</p>
                    <p className="role-tag">{p.role}</p>
                  </header>
                  <ul className="list">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <Stack items={p.stack} label={`${p.name} tech stack`} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section wrap" id="experience" aria-labelledby="exp-title">
          <div className="section__aside">
            <h2 id="exp-title">Experience</h2>
          </div>
          <div className="section__main">
            {experience.map((job) => (
              <article key={job.company} className="job">
                <header className="job__head">
                  <div>
                    <h3 className="job__title">{job.title}</h3>
                    <p className="job__company">
                      {job.company}, {job.place}
                    </p>
                  </div>
                  <p className="job__period">{job.period}</p>
                </header>
                <ul className="list">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="section wrap" id="skills" aria-labelledby="skills-title">
          <div className="section__aside">
            <h2 id="skills-title">Skills</h2>
            <p>Grouped by where they sit in the stack.</p>
          </div>
          <div className="section__main">
            <dl className="skills">
              {skills.map((g) => (
                <div key={g.area} className="skills__row">
                  <dt>{g.area}</dt>
                  <dd>{g.items.join(', ')}</dd>
                </div>
              ))}
              <div className="skills__row skills__row--learning">
                <dt>Learning now</dt>
                <dd>{learning}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Background */}
        <section className="section wrap" aria-labelledby="bg-title">
          <div className="section__aside">
            <h2 id="bg-title">Background</h2>
          </div>
          <div className="section__main background">
            <div>
              <h3 className="job__title">{education.title}</h3>
              <p className="job__company">
                {education.school}, {education.period}
              </p>
            </div>
            <div>
              <h3 className="job__title">Languages</h3>
              <p className="job__company">{spokenLanguages.join(', ')}</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact__inner">
            <h2 id="contact-title" className="contact__title">
              Hiring for a full-stack or MERN role? I’d like to hear about it.
            </h2>
            <div className="contact__email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail email={profile.email} />
            </div>
            <ul className="contact__list">
              <li>
                <span>Phone</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  {profile.linkedinLabel}
                </a>
              </li>
              <li>
                <span>Based in</span>
                {profile.location}
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <p>© {year} {profile.name}</p>
        <p>Built with React, TypeScript and Vite.</p>
      </footer>
    </>
  )
}
