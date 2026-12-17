import { Link, useParams } from 'react-router-dom'
import { getProject } from '../data/projects.js'
import CodeWindow from '../components/CodeWindow.jsx'
import { localizeProject, useLang } from '../i18n.jsx'

function ProjectDetail() {
  const { id } = useParams()
  const { lang, t } = useLang()
  const found = getProject(id)
  const project = found ? localizeProject(found, lang) : null

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1>{t.detail.missing}</h1>
          <p>{t.detail.missingText}</p>
          <Link className="btn btn-primary" to="/projecten">
            {t.detail.back}
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <header className="page-head pb-3">
        <div className="container">
          <p className="eyebrow">{project.team ? t.card.team : t.card.solo}</p>
          <h1>{project.title}</h1>
        </div>
      </header>
      <section className="section pt-0">
        <div className="container">
          <CodeWindow large file={project.code.file} source={project.code.source} />
          <div className="row g-4 mt-1">
            <div className="col-lg-8">
              <h2 className="h5">{t.detail.contribution}</h2>
              <p>{project.contribution}</p>
              <ul className="mb-0">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="col-lg-4">
              <ul className="list-inline mb-0">
                {project.stack.map((item) => (
                  <li className="list-inline-item mb-2" key={item}>
                    <span className="badge rounded-pill text-bg-primary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="d-flex flex-wrap gap-2 mt-4">
            {project.href ? (
              <a className="btn btn-primary" href={project.href} target="_blank" rel="noreferrer">
                {t.detail.openApp}
              </a>
            ) : null}
            <Link className="btn btn-outline-primary" to="/projecten">
              {t.detail.all}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProjectDetail
