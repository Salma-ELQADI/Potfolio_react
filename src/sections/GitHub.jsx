import { contact, github, githubProjects } from '../data/portfolio'
import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import Icon from '../components/Icon'

const WEEKS = 52
const DAYS = 7

const MONTHS = [
  'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar',
  'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep',
]

const WEEKDAYS = [
  { label: 'Mon', row: 1 },
  { label: 'Wed', row: 3 },
  { label: 'Fri', row: 5 },
]

const LEVELS = [0, 1, 2, 3, 4]

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4f5d95',
  Python: '#3572a5',
}

// Distribution déterministe (aucun aléatoire) pour un rendu visuel
// plausible : semaines récentes plus denses, weekends plus légers.
// Chaque cellule est purement décorative — la seule donnée réelle
// affichée est le total « 263 contributions ».
function cellLevel(week, day) {
  const recency = (week + 1) / WEEKS
  const weekday = day === 0 || day === 6 ? 0.35 : 1
  const burst = 0.55 + 0.45 * Math.sin(week * 0.55)
  const gap = (week * 3 + day) % 7 === 0 ? 0 : 1
  const v = recency * weekday * burst * gap
  if (v < 0.2) return 0
  if (v < 0.4) return 1
  if (v < 0.6) return 2
  if (v < 0.8) return 3
  return 4
}

const CELLS = Array.from({ length: WEEKS * DAYS }, (_, index) => {
  const week = Math.floor(index / DAYS)
  const day = index % DAYS
  return cellLevel(week, day)
})

// Seuls les dépôts publics sont affichés (les privés/inaccessibles sont filtrés avant le rendu).
const PUBLIC_PROJECTS = githubProjects.filter((repo) => !repo.private)

function GithubProjectCard({ repo, index, t }) {
  const { ref, className, style } = useReveal({ transitionDelay: index * 90 })
  const languageColor = LANGUAGE_COLORS[repo.language]

  return (
    <article ref={ref} className={`github-project-card ${className}`} style={style}>
      <div className="github-project-top">
        <span className="github-project-icon" aria-hidden="true">
          <Icon name="file" />
        </span>
        <h4 className="github-project-name">{repo.name}</h4>
      </div>

      <p className="github-project-desc">{repo.description || t.github.noDescription}</p>

      <div className="github-project-meta">
        {repo.language && (
          <span className="github-project-lang">
            {languageColor && (
              <span
                className="github-project-lang-dot"
                style={{ background: languageColor }}
                aria-hidden="true"
              ></span>
            )}
            {repo.language}
          </span>
        )}
        {repo.stars > 0 && (
          <span className="github-project-stat">
            <Icon name="star" size={13} strokeWidth={2} />
            {repo.stars}
          </span>
        )}
        {repo.forks > 0 && (
          <span className="github-project-stat">
            <Icon name="git" size={13} strokeWidth={2} />
            {repo.forks}
          </span>
        )}
      </div>

      <a
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
        className="github-project-link"
        aria-label={`${repo.name} — ${t.github.visit}`}
      >
        {t.github.visit}
        <Icon name="external-link" size={14} strokeWidth={2} className="icon-flip-rtl" />
      </a>
    </article>
  )
}

export default function GitHub() {
  const { t } = useLanguage()
  const { ref, className } = useReveal()

  return (
    <section id="github" className="section github-section" aria-labelledby="github-title">
      <div className="container">
        <SectionHeader tag={t.github.tag}>
          <span id="github-title">
            {t.github.titleA} <span className="accent">{t.github.titleB}</span>
          </span>
        </SectionHeader>

        <div ref={ref} className={`github-card-wrap ${className}`}>
          <div className="github-card">
            <div className="github-card-head">
              <h3 className="github-count-heading">
                <span className="github-count-inline">{github.contributions}</span>{' '}
                {t.github.contributions}
              </h3>
            </div>

            <div
              className="github-graph"
              role="img"
              aria-label={`${github.contributions} ${t.github.contributions}`}
            >
              <div className="github-graph-scroll">
                <div className="github-graph-inner" dir="ltr">
                  <div className="gh-months-row">
                    <span className="gh-months-corner" aria-hidden="true"></span>
                    <div className="gh-months" aria-hidden="true">
                      {MONTHS.map((month, index) => (
                        <span key={`${month}-${index}`} className="gh-month">
                          {month}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="gh-body">
                    <div className="gh-days" aria-hidden="true">
                      {WEEKDAYS.map(({ label, row }) => (
                        <span key={label} className="gh-day" style={{ '--r': row }}>
                          {label}
                        </span>
                      ))}
                    </div>
                    <div className="gh-cells" aria-hidden="true">
                      {CELLS.map((level, index) => (
                        <span key={index} className={`gh-cell gh-cell-${level}`}></span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="gh-legend">
                <span className="gh-legend-label">{t.github.legend.less}</span>
                {LEVELS.map((level) => (
                  <span
                    key={level}
                    className={`gh-cell gh-cell-${level}`}
                    aria-hidden="true"
                  ></span>
                ))}
                <span className="gh-legend-label">{t.github.legend.more}</span>
              </div>
            </div>

            <div className="github-card-foot">
              <Button
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={
                  <Icon
                    name="external-link"
                    size={16}
                    strokeWidth={2}
                    className="icon-flip-rtl"
                  />
                }
              >
                {t.github.visit}
              </Button>
            </div>
          </div>
        </div>

        <div className="github-projects">
          <h3 className="github-subtitle">{t.github.projectsTitle}</h3>
          <div className="github-projects-grid">
            {PUBLIC_PROJECTS.map((repo, index) => (
              <GithubProjectCard key={repo.name} repo={repo} index={index} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}