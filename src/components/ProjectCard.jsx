import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import Icon from '../components/Icon'

export default function ProjectCard({ project, transitionDelay }) {
  const { t } = useLanguage()
  const { ref, className, style } = useReveal({ transitionDelay })

  return (
    <article ref={ref} className={`project-card ${className}`} style={style}>
      <div className="project-media">
        <img
          src={project.image}
          alt={`${project.name} — ${t.projects.imageAlt}`}
          className="project-img"
          loading="lazy"
        />
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-desc">{project.desc}</p>

        <div className="project-stack" aria-label={`${project.name} — technologies`}>
          {project.stack.map((tech) => (
            <span className="project-chip" key={tech.label}>
              {tech.icon && (
                <span className="project-chip-icon" aria-hidden="true">
                  <Icon name={tech.icon} size={14} />
                </span>
              )}
              {tech.label}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary project-btn"
              aria-label={`${project.name} — ${t.projects.actions.github}`}
            >
              <span className="project-btn-label">
                <Icon name="github" size={16} />
              </span>
              <span className="project-btn-text">{t.projects.actions.github}</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary project-btn"
              aria-label={`${project.name} — ${t.projects.actions.demo}`}
            >
              <span className="project-btn-label">
                <Icon
                  name="external-link"
                  size={15}
                  strokeWidth={2}
                  className="icon-flip-rtl"
                />
              </span>
              <span className="project-btn-text">{t.projects.actions.demo}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}