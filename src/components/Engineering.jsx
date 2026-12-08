import { useEffect, useState } from 'react'
import { engineering, technologies, labEntries } from '../data/engineering'
import { projects } from '../data/projects'
import { copy, route } from '../data/content'
import Icon from './Icon'

export function Headline({ lang }) {
  const d = engineering[lang]
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(
    !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % d.lines.length),
      4400,
    )
    return () => clearInterval(timer)
  }, [playing, d])
  return (
    <div className="headline">
      <span key={index}>{d.lines[index]}</span>
      <button
        aria-label={playing ? d.pause : d.play}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? 'Ⅱ' : '▶'}
      </button>
    </div>
  )
}

export function Metrics({ lang, project }) {
  const d = engineering[lang]
  const numbers = project
    ? d[project.id].metrics
    : [d.iliar.metrics[0], ...d.codeguard.metrics.slice(0, 2), ['2', d.degrees]]
  const targets = ['iliar', 'codeguard', 'codeguard', null]
  return (
    <div className="numbers">
      {numbers.map(([value, label], i) => {
        const body = (
          <>
            <strong>{value}</strong>
            <span>{label}</span>
          </>
        )
        return project ? (
          <div key={label}>{body}</div>
        ) : (
          <a
            key={label}
            href={targets[i] ? route(lang, targets[i]) : '#experience'}
          >
            {body}
          </a>
        )
      })}
    </div>
  )
}

export function Choices({ items, index, select, label }) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} aria-pressed={i === index} onClick={() => select(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}

export function Corpus({ lang, interactive = true }) {
  const d = engineering[lang]
  const [index, select] = useState(0)
  const labels = ['30 · ' + d.normal, '10 · ' + d.injected]
  return (
    <div className="corpus">
      <strong>{d.corpus} · 40</strong>
      <div className="matrix" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <i
            key={i}
            className={
              (i >= 30 ? 'fault ' : '') +
              (interactive && index !== Number(i >= 30) ? 'dim' : '')
            }
          />
        ))}
      </div>
      {interactive ? (
        <Choices
          items={labels}
          index={index}
          select={select}
          label={d.corpus}
        />
      ) : (
        <span>{labels.join(' / ')}</span>
      )}
    </div>
  )
}

export function Phone({ index = 0, alt }) {
  return (
    <div className="device">
      <img src={'/slide' + (index + 1) + '.webp'} loading="lazy" alt={alt} />
    </div>
  )
}

export function Expertise({ lang }) {
  const d = engineering[lang],
    t = copy[lang]
  const [tech, setTech] = useState(technologies[0][0])
  return (
    <section className="wrap block" id="expertise">
      <h2>{d.stack}</h2>
      <div className="techLayout">
        <div>
          {technologies.map((group, i) => (
            <div className="techRow" key={d.groups[i]}>
              <h3>{d.groups[i]}</h3>
              <div>
                {group.map((item) => (
                  <button
                    key={item[0]}
                    aria-pressed={tech === item}
                    onClick={() => setTech(item)}
                  >
                    {item[1] && (
                      <img
                        src={'/tech/' + item[1] + '.svg'}
                        alt=""
                        loading="lazy"
                        width="21"
                        height="21"
                      />
                    )}
                    {item[0]}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="techProof" aria-live="polite">
          <small>{t.applied}</small>
          <h3>{tech[0]}</h3>
          {tech.slice(2).map((id) => (
            <a key={id} href={route(lang, id)}>
              {projects.find((p) => p.id === id).title} ↗<p>{d[id].action}</p>
            </a>
          ))}
        </div>
      </div>
      <details className="knowledge">
        <summary>
          {t.knowledge} · {t.learning}
        </summary>
        <p>{t.basics.join(' · ')}</p>
        <p>{t.learning} · JUnit, Kubernetes, Azure DevOps</p>
      </details>
    </section>
  )
}

export function Lab({ lang }) {
  const entries = labEntries.filter(
    (entry) => entry.approved && entry[lang]?.paragraphs.length,
  )
  if (!entries.length) return null
  return (
    <section className="wrap block">
      <h2>{engineering[lang].lab}</h2>
      {entries.map((entry) => (
        <details key={entry.id}>
          <summary>{entry[lang].title}</summary>
          {entry[lang].paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </details>
      ))}
    </section>
  )
}

export function ProjectFeature({ project: p, lang }) {
  const t = copy[lang],
    story = engineering[lang][p.id]
  return (
    <article className="feature">
      <a
        className="featureArt"
        href={route(lang, p.id)}
        aria-label={p.id === 'codeguard' ? undefined : t.study + ' · ' + p.title}
      >
        {p.id === 'codeguard' ? (
          <Corpus lang={lang} interactive={false} />
        ) : p.id === 'iliar' ? (
          <img
            src="/projects/driving/preview.webp"
            alt={p[lang].captions[0]}
            loading="lazy"
          />
        ) : (
          <>
            <Phone alt={story.extra[0]} />
            <Phone index={1} alt={story.extra[1]} />
          </>
        )}
      </a>
      <div>
        <span className="eyebrow">{p[lang].category}</span>
        <h3>{p.title}</h3>
        <p>{p[lang].summary}</p>
        <p>{story.action}</p>
        <strong>{story.outcome}</strong>
        <div className="tags">
          {p.tools.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <div className="studyLinks">
          <a href={route(lang, p.id)}>
            {t.study}
            <Icon name="arrow" />
          </a>
          {p.github && <a href={p.github}>GitHub ↗</a>}
        </div>
      </div>
    </article>
  )
}
