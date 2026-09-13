import { useLanguage } from '../i18n/useLanguage'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <SectionHeader tag={t.projects.tag}>
          <span id="projects-title">
            {t.projects.titleA} <span className="accent">{t.projects.titleB}</span>
          </span>
        </SectionHeader>

        <div className="projects-grid">
          {t.projects.items.map((project, index) => (
            <ProjectCard key={project.number} project={project} transitionDelay={index * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}