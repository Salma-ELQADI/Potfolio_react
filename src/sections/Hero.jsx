import { Fragment } from 'react'
import mePhoto from '../assets/me.webp'
import { contact, cvPath } from '../data/portfolio'
import { useLanguage } from '../i18n/useLanguage'
import Rich from '../i18n/Rich'
import useTypewriter from '../hooks/useTypewriter'
import useCountUp from '../hooks/useCountUp'
import Button from '../components/Button'
import Icon from '../components/Icon'

const CV_URL = `${import.meta.env.BASE_URL}${cvPath}`

// Compteur animé (10+, 2, 2…).
function Stat({ target, suffix, label, start }) {
  const value = useCountUp(target, start)

  return (
    <div className="stat">
      <span className="stat-number">
        {value}
        {suffix && <span className="stat-suffix">{suffix}</span>}
      </span>
      <p>{label}</p>
    </div>
  )
}

// Section d'accueil : présentation, titre animé, statistiques et photo.
export default function Hero({ start }) {
  const { t } = useLanguage()
  const typedText = useTypewriter(t.hero.typed, start)

  return (
    <section id="home" className="hero" aria-label="intro">
      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-greeting">
            <span className="greeting-line" aria-hidden="true"></span>
            <p>{t.hero.greeting}</p>
          </div>

          <h1 className="hero-name">Salma EL QADI</h1>

          <div className="hero-title-wrapper">
            <h2 className="hero-title">
              <span className="typed-text">{typedText}</span>
              <span className="typed-cursor" aria-hidden="true">
                |
              </span>
            </h2>
          </div>

          <p className="hero-desc">
            <Rich content={t.hero.desc} />
          </p>

          <div className="hero-stats">
            {t.hero.stats.map((stat, index) => (
              <Fragment key={stat.label}>
                {index > 0 && <div className="stat-divider" aria-hidden="true"></div>}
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
              {t.hero.buttons.cv}
            </Button>
            <Button href="#contact" variant="secondary">
              {t.hero.buttons.contact}
            </Button>
          </div>

          <div className="hero-socials">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="GitHub"
              aria-label="GitHub"
            >
              <Icon name="github" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="social-link"
              title="Email"
              aria-label="Send me an email"
            >
              <Icon name="mail" strokeWidth={2} />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              title="LinkedIn"
              aria-label="LinkedIn profile"
            >
              <Icon name="linkedin" />
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-container">
            <div className="image-ring ring-1" aria-hidden="true"></div>
            <div className="image-ring ring-2" aria-hidden="true"></div>
            <img src={mePhoto} alt="Salma EL QADI" className="hero-photo" />
            <div className="image-badge">
              <span className="badge-dot" aria-hidden="true"></span>
              <span>{t.hero.badge}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line"></div>
        <span>{t.hero.scroll}</span>
      </div>
    </section>
  )
}