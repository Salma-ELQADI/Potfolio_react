import { useLanguage } from '../i18n/useLanguage'
import Rich from '../i18n/Rich'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import Icon from '../components/Icon'

// Carte "À propos" avec apparition au scroll.
function AboutCard({ card, index }) {
  const { ref, className, style } = useReveal({ transitionDelay: index * 80 })

  return (
    <div ref={ref} className={`about-card ${className}`} style={style}>
      <div className="card-icon" aria-hidden="true">
        <Icon name={card.icon} />
      </div>
      <h3>{card.title}</h3>
      <p>{card.text}</p>
    </div>
  )
}

export default function About() {
  const { t } = useLanguage()
  const { ref: textRef, className: textClassName } = useReveal()
  const { ref: cardsRef, className: cardsClassName } = useReveal()

  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader tag={t.about.tag}>
          <span id="about-title">
            {t.about.titleA} <span className="accent">{t.about.titleB}</span>
          </span>
        </SectionHeader>

        <div className="about-layout">
          <div ref={textRef} className={`about-text ${textClassName}`}>
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index}>
                <Rich content={paragraph} />
              </p>
            ))}
            <Button
              href="#contact"
              style={{ display: 'inline-flex', marginTop: '24px' }}
              icon={<Icon name="arrow-right" size={16} strokeWidth={2} className="icon-flip-rtl" />}
            >
              {t.about.cta}
            </Button>
          </div>

          <div ref={cardsRef} className={`about-cards ${cardsClassName}`}>
            {t.about.cards.map((card, index) => (
              <AboutCard key={card.title} card={card} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}