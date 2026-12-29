import { useEffect, useRef, useState } from 'react'
import headshot from '../assets/headshot.webp'
import screenshot from '../assets/prosperotv.webp'
import { Changes } from '../Changes'
import { education, goldibox, links, person, prosperotv as tv, roles, skills } from '../content'
import './B.css'

const START = 2014
const END = 2028
const NOW = new Date().getFullYear() + new Date().getMonth() / 12
const pct = (y: number) => ((Math.min(Math.max(y, START), END) - START) / (END - START)) * 100

type Show = {
  id: string; row: string; title: string; label: string; line: string; text: string
  from: number; to: number; tone: string; img?: string; alt?: string; href?: string; hrefLabel?: string
}

const shows: Show[] = [
  ...roles.map((r, i) => ({
    id: r.id, row: r.row, title: r.org, label: r.org, line: `${r.titles[0].title} · ${r.titles[0].dates}`, text: r.points[0],
    from: r.from, to: r.to, tone: ['teal', 'indigo', 'rose', 'plum', 'ochre'][i],
  })),
  {
    id: 'prosperotv', row: 'Projects', title: tv.title, label: tv.title, line: `Open source · ${tv.year}`, text: tv.summary,
    from: 2026.66, to: END, tone: 'sun', img: screenshot, alt: 'ProsperoTV’s Live TV screen', href: tv.link.href, hrefLabel: tv.link.label,
  },
  ...education.map((e, i) => ({
    id: e.id, row: 'Study', title: e.org, label: e.short, line: e.dates, text: `${e.title}.`,
    from: e.from, to: e.to, tone: ['green', 'ochre'][i],
  })),
]
const rows = ['Work', 'Projects', 'Study']

export function DesignB() {
  const [id, setId] = useState<string | null>(null)
  const guide = useRef<HTMLDivElement>(null)
  const show = shows.find((s) => s.id === id)

  // On narrow screens the guide scrolls sideways; open it at the present.
  useEffect(() => {
    const el = guide.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [])

  return (
    <div className="b">
      <a className="skip" href="#b-main">Skip to content</a>
      <header className="top">
        <a href="#b" onClick={() => setId(null)}>{person.name}</a>
        <nav aria-label="Main">
          <a href="#b-experience">Experience</a>
          <a href="#b-projects">Projects</a>
          <a href="#b-contact">Contact</a>
        </nav>
      </header>

      <main id="b-main">
        <section className="stage">
          <div className="now">
            <div className="about" aria-live="polite">
              {show ? (
                <>
                  <h1>{show.title}</h1>
                  <p className="line">{show.line}</p>
                  <p>{show.text}</p>
                </>
              ) : (
                <>
                  <h1>{person.name}</h1>
                  <p className="line">{person.role}</p>
                  <p>{person.intro}</p>
                </>
              )}
              <p className="actions">
                {show?.href && <a className="btn" href={show.href}>{show.hrefLabel}</a>}
                {show ? (
                  <button className="btn quiet" onClick={() => setId(null)}>Back to intro</button>
                ) : (
                  <a className="btn" href="#b-experience">See my experience</a>
                )}
              </p>
            </div>
            <div className="tv">
              <svg className="aerial" viewBox="0 0 120 60" aria-hidden="true"><path d="M60 60 24 12M60 60 94 6" /><circle cx="24" cy="12" r="4" /><circle cx="94" cy="6" r="4" /></svg>
              <div className="set">
                <div className={`screen ${show?.tone ?? ''}`}>
                  {show ? (
                    show.img ? <img src={show.img} alt={show.alt} /> : <span aria-hidden="true">{show.title.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                  ) : (
                    <img src={headshot} alt="Kalvin Johnston" />
                  )}
                </div>
                <div className="knobs" aria-hidden="true"><i /><i /><em /></div>
              </div>
            </div>
          </div>

          <div className="guide" ref={guide} tabIndex={0} role="region" aria-label="Career guide, 2014 to now">
            <div className="grid">
              <div className="axis" aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => START + i * 2).map((y) => (
                  <span key={y} style={{ left: `${pct(y)}%` }}>{y}</span>
                ))}
                <span className="nowtag" style={{ left: `${pct(NOW)}%` }}>Now</span>
              </div>
              {rows.map((r) => (
                <div className="lane" key={r}>
                  <h2>{r}</h2>
                  <div>
                    {shows.filter((s) => s.row === r).sort((x, y) => x.from - y.from).map((s) => (
                      <button key={s.id} className={s.tone} aria-pressed={s.id === id} onClick={() => setId(s.id)}
                        aria-label={`${s.label}, ${s.line}`} style={{ left: `${pct(s.from)}%`, width: `calc(${pct(s.to) - pct(s.from)}% - 4px)` }}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="line-now" aria-hidden="true"><i style={{ left: `${pct(NOW)}%` }} /></div>
            </div>
          </div>
        </section>

        <section id="b-experience" className="wrap">
          <h2>Experience</h2>
          <div className="jobs">
            {roles.map((r, i) => (
              <article key={r.id}>
                <div className={`tag ${['teal', 'indigo', 'rose', 'plum', 'ochre'][i]}`}>
                  <h3>{r.org}</h3>
                  <p>{r.about}, {r.city}</p>
                </div>
                <div>
                  {r.titles.map((t) => <p key={t.title}><b>{t.title}</b> <span className="line">{t.dates}</span></p>)}
                  <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {r.tech.length > 0 && <p className="line">{r.tech.join(', ')}</p>}
                </div>
              </article>
            ))}
            {education.map((e, i) => (
              <article key={e.id}>
                <div className={`tag ${['green', 'ochre'][i]}`}><h3>{e.org}</h3></div>
                <div><p><b>{e.title}</b> <span className="line">{e.dates}</span></p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="b-projects" className="wrap">
          <h2>Projects</h2>
          <article className="feature">
            <img src={screenshot} alt="ProsperoTV’s Live TV screen: a grid of channels drawn as small television sets" width="1440" height="810" loading="lazy" />
            <div>
              <h3>{tv.title}</h3>
              <p>{tv.summary}</p>
              <p>{tv.ownership}</p>
              <dl>{tv.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
              <a className="btn" href={tv.link.href}>{tv.link.label}</a>
            </div>
          </article>
          <Changes />
          <article className="gold green">
            <h3>{goldibox.title}</h3>
            <p>{goldibox.summary}</p>
            <a href={goldibox.link.href}>{goldibox.link.label}</a>
          </article>
        </section>

        <section className="wrap">
          <h2>Skills</h2>
          <dl className="tools">{skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>)}</dl>
        </section>
      </main>

      <footer id="b-contact">
        <div>
          <h2>Contact</h2>
          <p>{person.about}</p>
        </div>
        <ul>
          <li><a className="btn" href={`mailto:${person.email}`}>{person.email}</a></li>
          {links.map((l) => <li key={l.label}><a className="btn quiet" href={l.href}>{l.label}</a></li>)}
        </ul>
      </footer>
    </div>
  )
}
