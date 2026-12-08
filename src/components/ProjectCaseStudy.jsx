import Icon from './Icon'
import { route } from '../data/content'

export default function ProjectCaseStudy({ project, lang, t }) {
  const data = project[lang]
  const back = (
    <a className="back" href={route(lang) + '#projects'}>
      ← {t.back}
    </a>
  )
  return (
    <article className="study wrap">
      {back}
      <p className="eyebrow">
        {t.study} / {data.category}
      </p>
      <h1>{project.title}</h1>
      <p className="lead">{data.summary}</p>
      {project.github && (
        <a className="btn" href={project.github}>
          <Icon name="GitHub" />
          {t.source}
          <Icon name="out" />
        </a>
      )}
      {[
        'problem',
        'role',
        'steps',
        'tools',
        'implementation',
        'challenge',
        'result',
        'lesson',
      ].map((key, i) => (
        <section key={key}>
          <h2>{t.headings[i]}</h2>
          {key === 'steps' ? (
            <ol className="pipeline">
              {data.steps.map((step, n) => (
                <li key={step}>
                  {step}
                  {n < 3 && <Icon name="arrow" />}
                </li>
              ))}
            </ol>
          ) : key === 'tools' ? (
            <div className="tags">
              {project.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          ) : (
            <p>{data[key]}</p>
          )}
          {key === 'result' &&
            project.media?.map(([file, width, height], n) => (
              <figure key={file}>
                <img
                  loading="lazy"
                  src={'/projects/driving/' + file + '.png'}
                  width={width}
                  height={height}
                  alt={data.captions[n]}
                />
                <figcaption>{data.captions[n]}</figcaption>
              </figure>
            ))}
        </section>
      ))}
      {back}
    </article>
  )
}
