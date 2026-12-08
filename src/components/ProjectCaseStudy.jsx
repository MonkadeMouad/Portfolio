import { useEffect, useState } from 'react'
import { engineering } from '../data/engineering'
import { projects } from '../data/projects'
import { route, links } from '../data/content'
import { Metrics, Choices, Corpus, Phone } from './Engineering'

function Architecture({ project, lang }) {
  const [step, select] = useState(0)
  const [method, setMethod] = useState(0)
  const d = engineering[lang],
    story = d[project.id]
  return (
    <>
      <div className="diagram">
        <Choices
          items={project[lang].steps}
          index={step}
          select={select}
          label={project.title}
        />
        <p aria-live="polite">{story.details[step]}</p>
      </div>
      {story.methods && (
        <>
          <h3>{d.models}</h3>
          <Choices
            items={['Isolation Forest', 'DBSCAN', 'One-Class SVM']}
            index={method}
            select={setMethod}
            label={d.models}
          />
          <p aria-live="polite">{story.methods[method]}</p>
          <h3>{d.experiment}</h3>
          <div className="experiments">
            {['AST', 'Node2Vec'].map((name, i) => (
              <div key={name}>
                <strong>{name}</strong>
                <svg aria-hidden="true" viewBox="0 0 210 74">
                  <path
                    d={
                      i
                        ? 'M20 40L68 16L120 55L188 18M68 16L188 18M20 40L120 55'
                        : 'M105 12L45 58M105 12V58M105 12L165 58'
                    }
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  {(i
                    ? [
                        [20, 40],
                        [68, 16],
                        [120, 55],
                        [188, 18],
                      ]
                    : [
                        [105, 12],
                        [45, 58],
                        [105, 58],
                        [165, 58],
                      ]
                  ).map(([x, y]) => (
                    <circle
                      key={x + '-' + y}
                      cx={x}
                      cy={y}
                      r="7"
                      fill="currentColor"
                    />
                  ))}
                </svg>
                <p>{story.experiments[i]}</p>
              </div>
            ))}
          </div>
          <p>{story.experiments[2]}</p>
        </>
      )}
    </>
  )
}

function Gallery({ project, lang }) {
  const [index, select] = useState(0)
  const d = engineering[lang],
    story = d[project.id]
  if (project.id === 'codeguard') return <Corpus lang={lang} />
  const mobile = project.id === 'baccvs'
  const files = mobile
    ? []
    : [
        ...project.media.map(([file]) => file + '.png'),
        'resnet.webp',
        'mobile.webp',
      ]
  const caption = [...(project[lang].captions || []), ...story.extra][index]
  const src = '/projects/driving/' + files[index]
  return (
    <div className="gallery">
      <Choices
        items={story.media}
        index={index}
        select={select}
        label={d.gallery}
      />
      <figure aria-live="polite">
        {mobile ? (
          <Phone index={index} alt={caption} />
        ) : (
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            aria-label={d.zoom + ' · ' + caption}
          >
            <img src={src} alt={caption} />
          </a>
        )}
        <figcaption>{caption}</figcaption>
      </figure>
    </div>
  )
}

export default function ProjectCaseStudy({ project, lang, t }) {
  const d = engineering[lang],
    story = d[project.id],
    data = project[lang]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const [active, setActive] = useState('overview')
  useEffect(() => {
    const sections = [...document.querySelectorAll('.chapters section')]
    const update = () => {
      const y = window.scrollY
      const end = document.documentElement.scrollHeight - innerHeight
      document.querySelector('.reading').style.transform =
        'scaleX(' + y / Math.max(1, end) + ')'
      setActive(
        y >= end - 2
          ? sections.at(-1).id
          : sections.filter((s) => s.getBoundingClientRect().top <= 165).at(-1)
              ?.id || 'overview',
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  const h = t.headings
  const chapters = [
    [
      'overview',
      h[0],
      <>
        <p>{data.problem}</p>
        <h3>{h[1]}</h3>
        <p>{data.role}</p>
        <div className="tags">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </>,
    ],
    [
      'media',
      project.id === 'codeguard' ? d.corpus : d.gallery,
      <Gallery project={project} lang={lang} />,
    ],
    [
      'timeline',
      d.timeline,
      <>
        <strong>{story.when}</strong>
        <ol className="phases">
          {story.phases.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </>,
    ],
    ['architecture', h[2], <Architecture project={project} lang={lang} />],
    ['implementation', h[4], <p>{data.implementation}</p>],
    [
      'results',
      h[6],
      <>
        <p>{data.result}</p>
        <h3>{d.limits}</h3>
        <p>{story.limits}</p>
      </>,
    ],
    ['challenge', h[5], <p>{data.challenge}</p>],
    ['lesson', h[7], <p>{data.lesson}</p>],
  ]
  return (
    <article className="wrap casePage">
      <div className="reading" />
      <a className="back" href={route(lang) + '#projects'}>
        ← {t.back}
      </a>
      <div className="caseHero">
        <div>
          <span className="eyebrow">{data.category}</span>
          <h1>{project.title}</h1>
          <p>{data.summary}</p>
          {project.github && (
            <a className="back" href={project.github}>
              {t.source} ↗
            </a>
          )}
        </div>
        <div className="caseVisual">
          {project.id === 'baccvs' ? (
            <Phone alt={story.extra[0]} />
          ) : (
            <img
              src={
                project.id === 'iliar'
                  ? '/projects/driving/preview.webp'
                  : '/codeguard.svg'
              }
              alt={data.captions?.[0] || ''}
            />
          )}
        </div>
      </div>
      <Metrics lang={lang} project={project} />
      <div className="reader">
        <aside aria-label={d.contents}>
          <small>{d.contents}</small>
          {chapters.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={id === active ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
          <select
            aria-label={d.contents}
            value={active}
            onChange={(e) => {
              location.hash = e.target.value
            }}
          >
            {chapters.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </aside>
        <div className="chapters">
          {chapters.map(([id, label, body]) => (
            <section key={id} id={id}>
              <h2>{label}</h2>
              {body}
            </section>
          ))}
          <div className="studyLinks">
            <a className="btn primary" href={links.Email}>
              {d.talk}
            </a>
            <a href={route(lang, next.id)}>
              {d.next} · {next.title} →
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
