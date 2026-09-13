import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'

// Catégorie de compétences (Frontend, Backend, …).
function SkillCategory({ category }) {
  const { ref, className } = useReveal()

  return (
    <div ref={ref} className={`skills-category ${className}`}>
      <div className="skills-cat-header">
        <h3>{category.category}</h3>
      </div>
      <div className="skills-badges">
        {category.items.map((item) => (
          <div className="skill-badge" key={item.name}>
            <span className="skill-badge-icon" aria-hidden="true">
              <Icon name={item.icon} />
            </span>
            <span className="skill-badge-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader tag={t.skills.tag}>
          <span id="skills-title">
            {t.skills.titleA} <span className="accent">{t.skills.titleB}</span>
          </span>
        </SectionHeader>

        <div className="skills-categories">
          {t.skills.categories.map((category) => (
            <SkillCategory key={category.category} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}