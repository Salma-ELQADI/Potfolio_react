import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'

// Carte d'expérience professionnelle.
function ExperienceCard({ experience }) {
  const { ref, className } = useReveal()

  return (
    <div ref={ref} className={`exp-card ${className}`}>
      <div className="exp-header">
        <div className="exp-icon" aria-hidden="true">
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
          {experience.bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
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
  const { t } = useLanguage()

  return (
    <section
      id="experience"
      className="section exp-section"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionHeader tag={t.experience.tag}>
          <span id="experience-title">
            {t.experience.titleA} <span className="accent">{t.experience.titleB}</span>
          </span>
        </SectionHeader>

        <div className="exp-grid">
          {t.experience.items.map((experience) => (
            <ExperienceCard key={experience.title} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  )
}