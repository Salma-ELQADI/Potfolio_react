import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'

// Couleurs officielles / inspirées des marques — utilisées uniquement pour
// colorer les logos, les bordures et les halos (jamais de fonds massifs).
const TECH_COLORS = {
  html5: '#E34F26',
  javascript: '#F7DF1E',
  react: '#61DAFB',
  tailwind: '#06B6D4',
  php: '#777BB4',
  laravel: '#FF2D20',
  api: '#4C8DFF',
  mysql: '#4479A1',
  sqlserver: '#CC2927',
  github: '#181717',
  vscode: '#007ACC',
  postman: '#FF6C37',
  figma: '#F24E1E',
  jira: '#0052CC',
  uml: '#8892B0',
}

// Composition "constellation" : le nombre de cartes par ligne et un léger
// décalage horizontal organique. L'ordre suit les catégories (i18n).
const ROW_LENGTHS = [5, 4, 3, 3]
const ROW_OFFSETS = [0, 26, -22, 14]

// Carte technologique : logo réel + nom, identité colorée au survol.
function TechCard({ item }) {
  return (
    <article className="tech-card" style={{ '--brand': TECH_COLORS[item.icon] }}>
      <span className="tech-card-logo" aria-hidden="true">
        <Icon name={item.icon} />
      </span>
      <span className="tech-card-name">{item.name}</span>
    </article>
  )
}

export default function Skills() {
  const { t } = useLanguage()
  const { ref, className } = useReveal()
  const total = t.skills.categories.reduce((sum, category) => sum + category.items.length, 0)

  // Aplatit les catégories dans l'ordre (i18n) puis découpe la constellation.
  const flat = t.skills.categories.flatMap((category) => category.items)
  const rows = ROW_LENGTHS.reduce(
    (result, length, index) => {
      const items = flat.slice(result.total, result.total + length)
      result.rows.push({ key: index, shift: ROW_OFFSETS[index], items })
      result.total += length
      return result
    },
    { rows: [], total: 0 },
  ).rows

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="skills-bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>

      <div className="container">
        <SectionHeader tag={t.skills.tag}>
          <span id="skills-title">
            {t.skills.titleA} <span className="accent">{t.skills.titleB}</span>
          </span>
        </SectionHeader>

        <div className="tech-stack-meta">
          <span className="tech-count">
            {total} {t.skills.technologyCount}
          </span>
        </div>

        <div ref={ref} className={`constellation ${className}`}>
          {rows.map((row) => (
            <div
              key={row.key}
              className="constellation-row"
              style={{ '--shift': `${row.shift}px` }}
            >
              {row.items.map((item) => (
                <TechCard key={item.name} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}