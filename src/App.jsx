import { useEffect, useRef, useState } from 'react'
import { projects } from './data/projects'
import { copy, links, route, sections } from './data/content'
import Icon from './components/Icon'
import ProjectCaseStudy from './components/ProjectCaseStudy'
import portrait from './assets/profile-cv.webp'
import knot from './assets/knot.webp'
import smallKnot from './assets/knot-small.webp'
import './App.css'

const project = projects.find((p) =>
  location.pathname.match('/work/' + p.id + '/?$'),
)
const lang = location.pathname.startsWith('/fr/') ? 'fr' : 'en'
const t = copy[lang]
const home = route(lang)
const other = lang === 'fr' ? 'en' : 'fr'
function Header({ theme, toggle }) {
  const [active, setActive] = useState(project ? 'projects' : 'home')
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  useEffect(() => {
    if (project) return
    const track = () =>
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? 'contact'
          : sections
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top <=
                  120,
              )
              .at(-1) || 'home',
      )
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])
  function changeLanguage() {
    localStorage.setItem('lang', other)
    location.assign(route(other, project?.id) + (project ? '' : '#' + active))
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          menu.current.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href={home + '#home'}
          aria-label={'Mouad Monkade · ' + t.nav[0]}
          onClick={() => setOpen(false)}
        >
          <svg width="55" height="32" viewBox="0 0 56 32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M0 28 6 4h5l4 13L25 4h5l-6 24h-5l3-13-9 12-4-12-4 13Z"
            />
            <path
              fill="var(--accent)"
              d="M26 28 32 4h5l4 13L51 4h5l-6 24h-5l3-13-9 12-4-12-4 13Z"
            />
          </svg>
        </a>
        <button
          className="hamburger"
          aria-controls="nav"
          aria-expanded={open}
          aria-label={t.menu}
          ref={menu}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="nav" className={open ? 'open' : ''}>
          {sections.map((s, i) => (
            <a
              key={s}
              href={home + '#' + s}
              onClick={() => setOpen(false)}
              aria-current={active === s ? 'location' : undefined}
            >
              {t.nav[i]}
            </a>
          ))}
        </nav>
        <div className="switches">
          <button onClick={changeLanguage} aria-label={t.language}>
            <Icon name="globe" size={16} />
            {lang.toUpperCase()}
            <span>⌄</span>
          </button>
          <button
            aria-label={theme === 'dark' ? t.theme : t.dark}
            onClick={toggle}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={21} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Social({ expanded = false }) {
  return (
    <div className="social">
      {Object.entries(links).map(([name, url]) => (
        <a
          href={url}
          key={name}
          aria-label={expanded ? undefined : name === 'Email' ? t.email : name}
        >
          <Icon name={name} size={21} />
          {expanded && (name === 'Email' ? url.slice(7) : name)}
        </a>
      ))}
    </div>
  )
}

function Hero() {
  const cv = useRef(null)
  return (
    <section className="hero" id="home">
      <div className="wrap heroInner">
        <div className="copy">
          <div className="status">
            <i />
            {t.status}
          </div>
          <h1>Mouad Monkade</h1>
          <p className="role">{t.role}</p>
          <p className="intro">{t.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              {t.work}
              <Icon name="down" />
            </a>
            <details
              ref={cv}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  cv.current.open = false
                  cv.current.firstChild.focus()
                }
              }}
              onBlur={(e) => {
                if (!cv.current.contains(e.relatedTarget))
                  cv.current.open = false
              }}
            >
              <summary className="btn">
                <Icon name="file" />
                {t.cv}
              </summary>
              <div className="resumes">
                {t.resumes.map((label) => (
                  <a
                    key={label}
                    href={
                      links.Email +
                      '?subject=' +
                      encodeURIComponent(t.cv + ' — ' + label)
                    }
                  >
                    {label}
                    <Icon name="out" />
                  </a>
                ))}
              </div>
            </details>
          </div>
          <div className="meta">
            <Social />
            <span>
              <Icon name="pin" size={17} />
              Paris, France
            </span>
          </div>
        </div>
        <div className="art">
          <picture>
            <source media="(max-width: 700px)" srcSet={smallKnot} />
            <img
              src={knot}
              fetchPriority="high"
              width="960"
              height="960"
              alt=""
            />
          </picture>
          <p>{t.disciplines}</p>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState(0)
  return (
    <section id="projects" className="wrap block">
      <div className="sectionHead">
        <h2>{t.selected}</h2>
        <div className="filters">
          {t.filters.map((label, i) => (
            <button
              key={label}
              aria-pressed={i === filter}
              onClick={() => setFilter(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="cards" aria-live="polite">
        {projects
          .filter((p) => !filter || p.fields.includes(filter))
          .sort((a, b) =>
            filter === 1 ? a.fields.length - b.fields.length : 0,
          )
          .map((p) => (
            <a key={p.id} href={route(lang, p.id)} className="card">
              <div className={'cover ' + p.id} aria-hidden="true">
                {p.id === 'iliar' ? (
                  <img src="/projects/driving/preview.webp" alt="" />
                ) : (
                  <img src={'/' + p.id + '.svg'} alt="" />
                )}
              </div>
              <div className="info">
                <span className="eyebrow">{p[lang].category}</span>
                <h3>
                  {p.title}
                  <Icon name="out" />
                </h3>
                <p>{p[lang].summary}</p>
                <div className="tags">
                  {p.tools.slice(0, 3).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
      </div>
    </section>
  )
}

function Expertise() {
  const evidence = [[2], [2], [0, 1], [1, 0], [2]]
  return (
    <section className="wrap block" id="expertise">
      <h2>{t.skills}</h2>
      {t.areas.map((title, i) => (
        <div className="skill" key={title}>
          <h3>{title}</h3>
          <div>
            <small>{t.applied}</small>
            {t.practices[i]}
            <div>
              {evidence[i].map((index) => (
                <a key={index} href={route(lang, projects[index].id)}>
                  {projects[index].title} ↗
                </a>
              ))}
            </div>
          </div>
          <div>
            <small>{t.knowledge}</small>
            {t.basics[i]}
          </div>
        </div>
      ))}
      <p>{t.learning} · JUnit, Kubernetes, Azure DevOps</p>
    </section>
  )
}

function Profile() {
  return (
    <>
      <section className="wrap block" id="experience">
        <h2>{t.journey}</h2>
        {t.timeline.map(([date, title, org, body]) => (
          <article key={date} className="event">
            <span>{date}</span>
            <div>
              <h3>{title}</h3>
              <strong>{org}</strong>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="wrap block" id="about">
        <div className="bio">
          <img
            loading="lazy"
            width="337"
            height="421"
            src={portrait}
            alt={t.alt}
          />
          <div>
            <h2>{t.about}</h2>
            <p>{t.bio}</p>
          </div>
        </div>
        <div className="offer">
          <div>
            <span className="eyebrow">Monkade AI Solutions</span>
            <h2>{t.services}</h2>
            <a
              className="btn"
              href={links.Email + '?subject=' + encodeURIComponent(t.discuss)}
            >
              {t.discuss}
              <Icon name="out" />
            </a>
          </div>
          <ul>
            {t.offers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap block" id="contact">
        <h2>{t.contact}</h2>
        <p>{t.invite}</p>
        <Social expanded />
        <p>Paris, France</p>
      </section>
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme || 'dark',
  )
  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      (project ? project.title + ' | ' : '') + 'Mouad Monkade | ' + t.role
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' })
  }, [])
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    setTheme(next)
  }
  return (
    <>
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <Header theme={theme} toggle={toggle} />
      <main id="main" tabIndex="-1">
        {project ? (
          <ProjectCaseStudy project={project} lang={lang} t={t} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Expertise />
            <Profile />
          </>
        )}
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Mouad Monkade
        <a href="#main">
          {t.top} <Icon name="up" />
        </a>
      </footer>
    </>
  )
}
