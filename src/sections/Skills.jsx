import { skills } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'

// Catégorie de compétences (Frontend, Backend, ...).
function SkillCategory({ category }) {
  const reveal = useReveal()

  return (
    <div ref={reveal.ref} className={`skills-category ${reveal.className}`}>
      <div className="skills-cat-header">
        <h3>{category.category}</h3>
      </div>
      <div className="skills-badges">
        {category.items.map((item) => (
          <div className="skill-badge" key={item.name}>
            <span className="skill-badge-icon">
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
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeader tag="Mon arsenal">
          Compé<span className="accent">tences</span>
        </SectionHeader>

        <div className="skills-categories">
          {skills.map((category) => (
            <SkillCategory key={category.category} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
