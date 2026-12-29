import headshot from '../assets/headshot.webp'
import screenshot from '../assets/prosperotv.webp'
import { Changes } from '../Changes'
import { education, goldibox, links, person, prosperotv as tv, roles, skills } from '../content'
import './A.css'

export function DesignA() {
  return (
    <div className="a">
      <a className="skip" href="#a-main">Skip to content</a>
      <header className="bar">
        <a href="#a" className="name">{person.name}</a>
        <nav aria-label="Main">
          <a href="#a-experience">Experience</a>
          <a href="#a-projects">Projects</a>
          <a href="#a-contact">Contact</a>
        </nav>
      </header>

      <main id="a-main">
        <section className="hero">
          <div>
            <h1>{person.headline}</h1>
            <p>{person.intro}</p>
          </div>
          <img src={headshot} alt="Kalvin Johnston" width="800" height="800" />
        </section>

        <section id="a-experience" className="rows">
          <h2>Experience</h2>
          {roles.map((r) => (
            <article className="row role" key={r.id}>
              <p className="when">{Math.floor(r.from)}</p>
              <div>
                <h3>{r.org}</h3>
                <p className="soft">{r.about}, {r.city}</p>
              </div>
              <div className="side">
                {r.titles.map((t) => <p key={t.title}><b>{t.title}</b>{t.dates}</p>)}
              </div>
              <div className="body">
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p>{r.tech.join(', ')}</p>
              </div>
            </article>
          ))}
          {education.map((e) => (
            <article className="row" key={e.id}>
              <p className="when">{Math.floor(e.from)}</p>
              <div><h3>{e.org}</h3></div>
              <div className="side"><p><b>{e.title}</b>{e.dates}</p></div>
            </article>
          ))}
        </section>

        <section id="a-projects" className="rows">
          <h2>Projects</h2>
          <article className="lead">
            <div className="row">
              <p className="when">{tv.year}</p>
              <div>
                <h3>{tv.title}</h3>
                <p>{tv.summary}</p>
                <p>{tv.ownership}</p>
                <a href={tv.link.href}>{tv.link.label}</a>
              </div>
              <dl>
                {tv.facts.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            </div>
            <img src={screenshot} alt="ProsperoTV’s Live TV screen: a grid of channels drawn as small television sets" width="1440" height="810" loading="lazy" />
            <Changes />
          </article>
          <article className="row">
            <p className="when">{goldibox.year}</p>
            <div>
              <h3>{goldibox.title}</h3>
              <p>{goldibox.summary}</p>
              <a href={goldibox.link.href}>{goldibox.link.label}</a>
            </div>
          </article>
        </section>

        <section className="rows">
          <h2>Skills</h2>
          <div className="tools">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="a-contact">
        <h2>Contact</h2>
        <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
        <p>{person.about}</p>
        <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
      </footer>
    </div>
  )
}
