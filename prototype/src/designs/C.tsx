import headshot from '../assets/headshot.webp'
import screenshot from '../assets/prosperotv.webp'
import { Changes } from '../Changes'
import { education, goldibox, links, person, prosperotv as tv, roles, skills } from '../content'
import './C.css'

// A gantry crane like Samson and Goliath in Belfast: one broad leg, one thin A-frame leg.
const Crane = ({ sign = false }) => (
  <>
    <path className="cr-d" d="M44 60 62 330H40L20 60Z" />
    <path className="cr" d="M20 60H44L52 330H10Z" />
    <path className="cr-l" d="M318 60 296 330M326 60 352 330M308 200H340" />
    <path className="cr" d="M-20 18H372V60H-20Z" />
    <path className="cr-d" d="M-20 50H372V60H-20Z" />
    <path className="cr-k" d="M150 60H196V74H150ZM162 74V150M184 74V150M156 150H190V160H156Z" />
    {sign && <text x="70" y="48">H&amp;W</text>}
  </>
)

const ARCH = { x0: 0, x1: 620, base: 215, rise: 210 }
const archY = (x: number, rise: number) => ARCH.base - rise * (1 - ((x - 310) / 310) ** 2)
const hangers = Array.from({ length: 19 }, (_, i) => 31 * (i + 1))

const Bridge = () => (
  <>
    <path className="br-w" d={hangers.map((x) => `M${x} ${archY(x, ARCH.rise).toFixed(1)}V${Math.max(200, archY(x, 160)).toFixed(1)}`).join('')} />
    <path className="br-w" d={hangers.slice(0, -1).map((x) => `M${x} ${archY(x, ARCH.rise).toFixed(1)}L${x + 31} ${archY(x + 31, 160).toFixed(1)}`).join('')} />
    <path className="br" d="M0 215Q310 -205 620 215" />
    <path className="br" d="M0 215Q310 -105 620 215" />
    <path className="br-f" d="M-130 196H750V210H-130Z" />
    <path className="py" d="M-34 130H-4V300H-34ZM8 130H34V300H8ZM586 130H612V300H586ZM624 130H654V300H624Z" />
    <path className="py-d" d="M-12 130H-4V300H-12ZM26 130H34V300H26ZM604 130H612V300H604ZM646 130H654V300H646Z" />
  </>
)

const Opera = () => (
  <>
    <path className="op-b" d="M-30 120H330L318 150H-18Z" />
    <path className="op-d" d="M18 120C30 62 62 26 108 4 112 50 108 90 92 120Z" />
    <path className="op" d="M0 120C6 72 40 34 92 22 74 56 66 90 72 120Z" />
    <path className="op-d" d="M112 120C118 50 152 4 212 -26 214 40 206 88 188 120Z" />
    <path className="op" d="M92 120C98 60 134 14 190 -8 168 38 160 84 168 120Z" />
    <path className="op-d" d="M212 120C216 74 244 44 288 28 288 66 284 96 272 120Z" />
    <path className="op" d="M196 120C200 80 226 52 268 38 252 68 246 94 252 120Z" />
  </>
)

function Harbour() {
  return (
    <svg className="harbour" viewBox="0 0 1600 640" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Belfast’s yellow shipyard cranes on the left, the Sydney Harbour Bridge and Opera House on the right, across one stretch of water">
      <circle className="sun" cx="800" cy="330" r="96" />
      <g className="stars">{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 379) % 1600} cy={150 + ((i * 97) % 200)} r={i % 5 ? 1.6 : 2.6} />)}</g>
      <path className="hill" d="M0 420C90 360 160 340 250 300 300 278 330 330 390 336 470 344 540 400 700 440H0Z" />
      <path className="far" d="M860 456V392H900V372H930V404H968V350H996V404H1040V330H1070V396H1110V360H1150V404H1200V340H1232V396H1290V310H1318V396H1370V352H1410V404H1470V330H1504V388H1560V360H1600V456Z" />
      <g className="belfast">
        <g transform="translate(330 206) scale(.68)"><Crane /></g>
        <g transform="translate(70 128) scale(.96)"><Crane sign /></g>
      </g>
      <g className="sydney">
        <g transform="translate(900 168)"><Bridge /></g>
        <g transform="translate(820 322) scale(.92)"><Opera /></g>
      </g>
      <path className="land" d="M0 430H640L600 468H0Z" />
      <path className="sea" d="M0 452H1600V640H0Z" />
      <path className="glint" d="M690 474H910M730 496H870M660 520H940M752 546H850M120 500H330M200 530H470M1010 500H1300M1120 536H1440M80 580H300M560 590H760M980 584H1200" />
    </svg>
  )
}

function Place({ city, line }: { city: 'Sydney' | 'Belfast'; line: string }) {
  return (
    <section id={`c-${city.toLowerCase()}`} className={`place ${city.toLowerCase()}`}>
      <div className="head"><h2>{city}</h2><p>{line}</p></div>
      <div className="jobs">
        {roles.filter((r) => r.city === city).map((r) => (
          <article key={r.id}>
            <h3>{r.org}</h3>
            <p>{r.about}</p>
            {r.titles.map((t) => <p className="meta" key={t.title}>{t.title}, {t.dates}</p>)}
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {r.tech.length > 0 && <p className="meta">{r.tech.join(', ')}</p>}
          </article>
        ))}
        {city === 'Belfast' && (
          <article>
            <h3>Education</h3>
            {education.map((e) => <p key={e.id}><b>{e.org}</b><br />{e.title}, {e.dates}</p>)}
          </article>
        )}
      </div>
    </section>
  )
}

export function DesignC() {
  return (
    <div className="c">
      <a className="skip" href="#c-main">Skip to content</a>
      <main>
      <div className="poster">
        <header>
          <a href="#c">{person.name}</a>
          <nav aria-label="Main">
            <a href="#c-sydney">Experience</a>
            <a href="#c-projects">Projects</a>
            <a href="#c-contact">Contact</a>
          </nav>
        </header>
        <div className="title" id="c-main" tabIndex={-1}>
          <h1>Engineering manager and .NET engineer. Belfast, then Sydney.</h1>
          <p>{person.intro}</p>
        </div>
        <Harbour />
      </div>

        <Place city="Sydney" line="Brokerage, 2023 to now" />
        <Place city="Belfast" line="Healthcare software and a degree, 2014 to 2023" />
        <section id="c-projects" className="projects">
          <article className="tv">
            <div>
              <h2>{tv.title}</h2>
              <p>{tv.summary}</p>
              <p>{tv.ownership}</p>
              <a className="btn" href={tv.link.href}>{tv.link.label}</a>
            </div>
            <img src={screenshot} alt="ProsperoTV’s Live TV screen: a grid of channels drawn as small television sets" width="1440" height="810" loading="lazy" />
          </article>
          <dl>{tv.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
          <Changes as="h3" />
          <article className="gold">
            <h3>{goldibox.title}</h3>
            <p>{goldibox.summary}</p>
            <a href={goldibox.link.href}>{goldibox.link.label}</a>
          </article>
        </section>
        <section className="tools">
          <h2>Skills</h2>
          <dl>{skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items.map((i) => <span key={i}>{i}</span>)}</dd></div>)}</dl>
        </section>
      </main>

      <footer id="c-contact">
        <img src={headshot} alt="Kalvin Johnston" width="800" height="800" loading="lazy" />
        <div>
          <h2>Contact</h2>
          <p>{person.about}</p>
          <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
          <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
        </div>
      </footer>
    </div>
  )
}
