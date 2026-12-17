import { Link } from 'react-router-dom'
import CodeWindow from './CodeWindow.jsx'
import { useLang } from '../i18n.jsx'

function preview(source) {
  return source.split('\n').slice(0, 8).join('\n')
}

function ProjectCard({ project }) {
  const { t } = useLang()

  return (
    <article className="card project-card h-100">
      <CodeWindow file={project.code.file} source={preview(project.code.source)} />
      <div className="card-body d-flex flex-column">
        <h2 className="h5 card-title mb-1">{project.title}</h2>
        <p className="text-body-secondary mb-3">
          {project.team ? t.card.team : t.card.solo}
        </p>
        <Link className="btn btn-outline-primary align-self-start mt-auto" to={`/projecten/${project.id}`}>
          {t.card.open}
        </Link>
      </div>
    </article>
  )
}

export default ProjectCard
