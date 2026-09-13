import { experiences } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'

// Carte d'expérience professionnelle.
function ExperienceCard({ experience }) {
  const reveal = useReveal()

  return (
    <div ref={reveal.ref} className={`exp-card ${reveal.className}`}>
      <div className="exp-header">
        <div className="exp-icon">
          <Icon name={experience.icon} />
        </div>
        <div className="exp-meta">
          <h3>{experience.title}</h3>
          <p className="exp-company">{experience.company}</p>
          <span className="exp-date">{experience.date}</span>
        </div>
      </div>

      <div className="exp-body">
        <ul>
          {experience.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>

      <div className="exp-stack">
        {experience.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section exp-section">
      <div className="container">
        <SectionHeader tag="Mon vécu">
          Expé<span className="accent">rience</span>
        </SectionHeader>

        <div className="exp-grid">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.title} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  )
}
