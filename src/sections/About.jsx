import { aboutCards } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import Icon from '../components/Icon'

// Carte "À propos" avec apparition au scroll.
function AboutCard({ card, index }) {
  const reveal = useReveal({ delay: card.delay, transitionDelay: index * 80 })

  return (
    <div ref={reveal.ref} className={`about-card ${reveal.className}`} style={reveal.style}>
      <div className="card-icon">
        <Icon name={card.icon} />
      </div>
      <h3>{card.title}</h3>
      <p>{card.text}</p>
    </div>
  )
}

export default function About() {
  const textReveal = useReveal()
  const cardsReveal = useReveal()

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeader tag="Qui suis-je ?">
          À propos <span className="accent">de moi</span>
        </SectionHeader>

        <div className="about-layout">
          <div ref={textReveal.ref} className={`about-text ${textReveal.className}`}>
            <p>
              Développeuse Web Full-Stack Junior spécialisée en{' '}
              <span className="highlight">Laravel</span>,{' '}
              <span className="highlight">React</span> et{' '}
              <span className="highlight">PHP</span>. Je suis motivée par la création de
              solutions web modernes, propres et efficaces.
            </p>
            <p>
              Toujours en apprentissage, j'aime relever des défis techniques et contribuer à
              des projets qui ont un impact réel. Je combine rigueur technique et sens du
              design pour livrer des produits de qualité.
            </p>
            <Button
              href="#contact"
              style={{ display: 'inline-flex', marginTop: '20px' }}
              icon={<Icon name="arrow-right" size={16} strokeWidth={2} />}
            >
              Travaillons ensemble
            </Button>
          </div>

          <div ref={cardsReveal.ref} className={`about-cards ${cardsReveal.className}`}>
            {aboutCards.map((card, index) => (
              <AboutCard key={card.title} card={card} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
