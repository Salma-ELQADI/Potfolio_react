import { useLanguage } from '../i18n/useLanguage'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  const { t } = useLanguage()

  // Les descriptions/titres proviennent des traductions (t.projects.items),
  // les données structurelles (image, stack, liens) du fichier statique
  // src/data/projects.js — fusion par position (même ordre partout).
  const merged = t.projects.items.map((item, index) => ({
    ...projects[index],
    name: item.name,
    desc: item.desc,
  }))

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
          {merged.map((project, index) => (
            <ProjectCard key={project.number} project={project} transitionDelay={index * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}