import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'

// Élément de la frise chronologique (Formation).
function TimelineItem({ item }) {
  const { ref, className } = useReveal()

  return (
    <div ref={ref} className={`timeline-item ${className}`}>
      <div className="timeline-dot" aria-hidden="true"></div>
      <div className="timeline-content">
        <span className="timeline-date">{item.date}</span>
        <h3>{item.title}</h3>
        {item.org && <p className="timeline-org">{item.org}</p>}
        {item.desc && <p className="timeline-desc">{item.desc}</p>}
        {item.tags?.length > 0 && (
          <div className="timeline-tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Education() {
  const { t } = useLanguage()

  return (
    <section
      id="education"
      className="section timeline-section"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeader tag={t.education.tag}>
          <span id="education-title">
            {t.education.titleA} <span className="accent">{t.education.titleB}</span>
          </span>
        </SectionHeader>

        <div className="timeline">
          {t.education.items.map((item) => (
            <TimelineItem key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}