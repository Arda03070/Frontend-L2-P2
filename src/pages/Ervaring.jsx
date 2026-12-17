import { Link } from 'react-router-dom'
import projects from '../data/projects.js'
import CodeWindow from '../components/CodeWindow.jsx'
import { useLang } from '../i18n.jsx'

function Ervaring() {
  const { t } = useLang()

  return (
    <>
      <header className="page-head pb-3">
        <div className="container d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <p className="eyebrow">{t.experience.eyebrow}</p>
            <h1>{t.experience.title}</h1>
            <p className="page-lead">{t.experience.lead}</p>
          </div>
          <img className="buddy-mini" src="/arda-poppetje.jpg" alt="" />
        </div>
      </header>
      <section className="section pt-0">
        <div className="container">
          <div className="row g-4">
            {projects.map((project) => (
              <div className="col-lg-6" key={project.id}>
                <CodeWindow file={project.code.file} source={project.code.source} />
                <p className="mt-2 mb-0 fw-semibold">{project.title}</p>
              </div>
            ))}
          </div>
          <Link className="btn btn-primary mt-4" to="/projecten">
            {t.experience.projects}
          </Link>
        </div>
      </section>
    </>
  )
}

export default Ervaring
