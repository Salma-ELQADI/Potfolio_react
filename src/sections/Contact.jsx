import { useEffect, useRef, useState } from 'react'
import { contact } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'

export default function Contact() {
  const infoReveal = useReveal()
  const formReveal = useReveal()
  const timerRef = useRef(null)
  const [sent, setSent] = useState(false)

  // On nettoie le minuteur si le composant est démonté.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)

    // Même comportement que l'ancienne version : message de succès 3 s,
    // puis remise à zéro du formulaire. Aucun envoi réel (pas de backend).
    timerRef.current = setTimeout(() => {
      formReveal.ref.current?.reset()
      setSent(false)
    }, 3000)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeader tag="Restons en contact">
          Contac<span className="accent">tez-moi</span>
        </SectionHeader>

        <div className="contact-layout">
          <div ref={infoReveal.ref} className={`contact-info ${infoReveal.className}`}>
            <p className="contact-intro">
              Vous avez un projet en tête ou une opportunité à partager ? Je serais ravie
              d'échanger avec vous !
            </p>

            <div className="contact-items">
              <a href={`mailto:${contact.email}`} className="contact-item">
                <div className="contact-icon">
                  <Icon name="mail" />
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <p>{contact.email}</p>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-icon">
                  <Icon name="location" />
                </div>
                <div>
                  <span className="contact-label">Localisation</span>
                  <p>{contact.location}</p>
                </div>
              </div>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-icon">
                  <Icon name="github" />
                </div>
                <div>
                  <span className="contact-label">GitHub</span>
                  <p>{contact.github}</p>
                </div>
              </a>
            </div>
          </div>

          <form
            ref={formReveal.ref}
            className={`contact-form ${formReveal.className}`}
            id="contactForm"
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <input type="text" id="name" name="name" placeholder=" " required />
              <label htmlFor="name">Votre nom</label>
              <div className="form-line"></div>
            </div>
            <div className="form-group">
              <input type="email" id="email" name="email" placeholder=" " required />
              <label htmlFor="email">Votre email</label>
              <div className="form-line"></div>
            </div>
            <div className="form-group">
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder=" "
                required
              ></textarea>
              <label htmlFor="message">Votre message</label>
              <div className="form-line"></div>
            </div>

            <button
              type="submit"
              className="btn btn-primary form-submit"
              disabled={sent}
              style={
                sent
                  ? { background: 'linear-gradient(135deg, #4ade80, #22c55e)' }
                  : undefined
              }
            >
              <span>{sent ? 'Envoyé ✓' : 'Envoyer le message'}</span>
              {!sent && <Icon name="send" size={16} strokeWidth={2} />}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
