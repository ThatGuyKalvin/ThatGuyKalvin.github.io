import headshot from '../assets/headshot.webp'
import screenshot from '../assets/prosperotv.webp'
import { education, links, person, roles, skills, work } from '../content'
import './A.css'

export function DesignA() {
  const [lead, ...rest] = work
  return (
    <div className="a">
      <a className="skip" href="#a-main">Skip to content</a>
      <header className="bar">
        <a href="#a" className="name">{person.name}</a>
        <nav aria-label="Main">
          <a href="#a-work">Work</a>
          <a href="#a-experience">Experience</a>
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

        <section id="a-work" className="rows">
          <h2>Work</h2>
          <article className="lead">
            <div className="row">
              <p className="when">{lead.year}</p>
              <div>
                <h3>{lead.title}</h3>
                <p>{lead.summary}</p>
                <p>{lead.detail}</p>
                <a href={lead.link!.href}>{lead.link!.label}</a>
              </div>
              <dl>
                {lead.facts!.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            </div>
            <img src={screenshot} alt="ProsperoTV’s Live TV screen: a grid of channels drawn as small television sets" width="1440" height="810" loading="lazy" />
          </article>
          {rest.map((w) => (
            <article className="row" key={w.id}>
              <p className="when">{w.year}</p>
              <div>
                <h3>{w.title}</h3>
                <p>{w.summary}</p>
                {w.link && <a href={w.link.href}>{w.link.label}</a>}
              </div>
              <p className="side"><b>{w.kind}</b>{w.tech.join(', ')}</p>
            </article>
          ))}
        </section>

        <section id="a-experience" className="rows">
          <h2>Experience</h2>
          {roles.map((r) => (
            <article className="row" key={r.id}>
              <p className="when">{Math.floor(r.from)}</p>
              <div>
                <h3>{r.org}</h3>
                <p>{r.summary}</p>
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <p className="side"><b>{r.title}</b>{r.dates}<br />{r.city}</p>
            </article>
          ))}
          {education.map((e) => (
            <article className="row" key={e.id}>
              <p className="when">{Math.floor(e.from)}</p>
              <div><h3>{e.org}</h3><p>{e.title}</p></div>
              <p className="side"><b>Education</b>{e.dates}</p>
            </article>
          ))}
        </section>

        <section className="rows">
          <h2>Tools</h2>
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
        <h2>Get in touch</h2>
        <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
        <p>{person.origin}</p>
        <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
      </footer>
    </div>
  )
}
