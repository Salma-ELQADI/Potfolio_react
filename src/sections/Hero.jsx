import { Fragment } from 'react'
import mePhoto from '../assets/me.png'
import { stats, typedPhrases } from '../data/portfolio'
import useTypewriter from '../hooks/useTypewriter'
import useCountUp from '../hooks/useCountUp'
import Button from '../components/Button'
import Icon from '../components/Icon'

const CV_URL = `${import.meta.env.BASE_URL}cv/Cvf Salma EL QADI.pdf`

// Compteur animé (10+, 2, 2...).
function Stat({ target, suffix, label, start }) {
  const value = useCountUp(target, start)

  return (
    <div className="stat">
      <span className="stat-number">{value}</span>
      {suffix && <span>{suffix}</span>}
      <p>{label}</p>
    </div>
  )
}

// Section d'accueil : présentation, titre animé, statistiques et photo.
export default function Hero({ start }) {
  const typedText = useTypewriter(typedPhrases, start)

  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-greeting">
            <span className="greeting-line"></span>
            <p>Bonjour, je suis</p>
          </div>

          <h2 className="hero-name">Salma ELQADI</h2>

          <div className="hero-title-wrapper">
            <h3 className="hero-title">
              <span className="typed-text">{typedText}</span>
              <span className="typed-cursor">|</span>
            </h3>
          </div>

          <p className="hero-desc">
            Passionnée par le développement web, je crée des applications performantes et
            évolutives avec <strong>Laravel</strong>, <strong>React</strong> et{' '}
            <strong>MySQL</strong>. J'aime apprendre et résoudre des problèmes concrets.
          </p>

          <div className="hero-stats">
            {stats.map((stat, index) => (
              <Fragment key={stat.label}>
                {index > 0 && <div className="stat-divider"></div>}
                <Stat {...stat} start={start} />
              </Fragment>
            ))}
          </div>

          <div className="hero-buttons">
            <Button
              href={CV_URL}
              download
              icon={<Icon name="download" size={16} strokeWidth={2} />}
            >
              Télécharger mon CV
            </Button>
            <Button href="#contact" variant="secondary">
              Me contacter
            </Button>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Salma-ELQADI"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="GitHub"
            >
              <Icon name="github" />
            </a>
            <a
              href="mailto:elqadi.salma.928@gmail.com"
              className="social-link"
              title="Email"
            >
              <Icon name="mail" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-container">
            <div className="image-ring ring-1"></div>
            <div className="image-ring ring-2"></div>
            <div className="image-ring ring-3"></div>
            <img src={mePhoto} alt="Salma ELQADI" className="hero-photo" />
            <div className="image-badge">
              <span className="badge-dot"></span>
              <span>Disponible</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  )
}
