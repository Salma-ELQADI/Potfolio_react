import { education } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'

// Élément de la frise chronologique (Formation).
function TimelineItem({ item }) {
  const reveal = useReveal()

  return (
    <div ref={reveal.ref} className={`timeline-item ${reveal.className}`}>
      <div className="timeline-dot"></div>
      <div className="timeline-content">
        <span className="timeline-date">{item.date}</span>
        <h3>{item.title}</h3>
        <p className="timeline-org">{item.org}</p>
        {item.desc && <p className="timeline-desc">{item.desc}</p>}
        {item.tags && (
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
  return (
    <section id="education" className="section timeline-section">
      <div className="container">
        <SectionHeader tag="Mon parcours">
          Forma<span className="accent">tion</span>
        </SectionHeader>

        <div className="timeline">
          {education.map((item) => (
            <TimelineItem key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
