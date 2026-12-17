import projects from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import { useLang } from '../i18n.jsx'

function Projecten() {
  const { t } = useLang()

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="eyebrow">{t.projectsPage.eyebrow}</p>
          <h1>{t.projectsPage.title}</h1>
        </div>
      </header>
      <section className="section pt-0">
        <div className="container">
          <div className="row g-4">
            {projects.map((project, index) => (
              <div className="col-md-6" key={project.id}>
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Projecten
