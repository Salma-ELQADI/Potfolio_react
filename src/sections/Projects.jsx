import { projects } from '../data/portfolio'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeader tag="Ce que j'ai construit">
          Mes <span className="accent">projets</span>
        </SectionHeader>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              transitionDelay={index * 60}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
