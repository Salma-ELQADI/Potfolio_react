import { useEffect, useRef, useState } from 'react'
import { contact } from '../data/portfolio'
import { useLanguage } from '../i18n/useLanguage'
import useReveal from '../hooks/useReveal'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'
import { sendContactMessage, isContactServiceConfigured } from '../services/contactService'
import { validateContactForm } from '../utils/form'

const EMPTY_VALUES = { name: '', email: '', subject: '', message: '' }
const FIELDS = ['name', 'email', 'subject', 'message']

export default function Contact() {
  const { t } = useLanguage()
  const { ref: infoRevealRef, className: infoClassName } = useReveal()
  const { ref: formRevealRef, className: formClassName } = useReveal()

  const formRef = useRef(null)
  const startTimeRef = useRef(0)
  const resetTimerRef = useRef(null)

  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  useEffect(() => () => clearTimeout(resetTimerRef.current), [])

  useEffect(() => {
    startTimeRef.current = Date.now()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      const next = validateContactForm({ ...values, [name]: value }, t.contact.form)
      if (!next[name]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }))
      }
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = formRef.current

    const honeypot = form?.website?.value
    const elapsed = Date.now() - startTimeRef.current
    if (honeypot || elapsed < 2000) {
      setErrors({ form: t.contact.form.validation.botBlocked })
      return
    }

    const nextErrors = validateContactForm(values, t.contact.form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setStatus('sending')
    setErrors({})

    try {
      await sendContactMessage(values)
      form?.reset()
      setValues(EMPTY_VALUES)
      setStatus('success')
      startTimeRef.current = Date.now()
      resetTimerRef.current = setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      console.error('Contact form error:', error)
      setErrors({ form: t.contact.form.error })
      setStatus('error')
    }
  }

  const renderField = (fieldName) => {
    const isTextarea = fieldName === 'message'
    const label = t.contact.form[fieldName]
    const placeholder = t.contact.form[`${fieldName}Placeholder`]
    const error = errors[fieldName]
    const className = `form-group${error ? ' invalid' : ''}`

    const commonProps = {
      id: fieldName,
      name: fieldName,
      value: values[fieldName],
      placeholder: ' ',
      title: placeholder,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${fieldName}-error` : undefined,
      onChange: handleChange,
    }

    if (isTextarea) {
      return (
        <div className={className}>
          <textarea rows="4" {...commonProps}></textarea>
          <label htmlFor={fieldName}>{label}</label>
          {error && (
            <p id={`${fieldName}-error`} className="field-error" role="alert">
              {error}
            </p>
          )}
        </div>
      )
    }

    return (
      <div className={className}>
        <input
          type={fieldName === 'email' ? 'email' : 'text'}
          autoComplete={fieldName === 'email' ? 'email' : 'off'}
          {...commonProps}
        />
        <label htmlFor={fieldName}>{label}</label>
        {error && (
          <p id={`${fieldName}-error`} className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader tag={t.contact.tag}>
          <span id="contact-title">
            {t.contact.titleA} <span className="accent">{t.contact.titleB}</span>
          </span>
        </SectionHeader>

        <div className="contact-layout">
          <div ref={infoRevealRef} className={`contact-info ${infoClassName}`}>
            <p className="contact-intro">{t.contact.intro}</p>

            <div className="contact-items">
              <a href={`mailto:${contact.email}`} className="contact-item">
                <div className="contact-icon" aria-hidden="true">
                  <Icon name="mail" />
                </div>
                <div>
                  <span className="contact-label">{t.contact.labels.email}</span>
                  <p>{contact.email}</p>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-icon" aria-hidden="true">
                  <Icon name="location" />
                </div>
                <div>
                  <span className="contact-label">{t.contact.labels.location}</span>
                  <p>{t.contact.location}</p>
                </div>
              </div>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-icon" aria-hidden="true">
                  <Icon name="github" />
                </div>
                <div>
                  <span className="contact-label">{t.contact.labels.github}</span>
                  <p>{contact.github}</p>
                </div>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
                aria-label="LinkedIn profile"
              >
                <div className="contact-icon" aria-hidden="true">
                  <Icon name="linkedin" />
                </div>
                <div>
                  <span className="contact-label">{t.contact.labels.linkedin}</span>
                  <p>{contact.linkedin}</p>
                </div>
              </a>
            </div>
          </div>

          <form
            ref={formRevealRef}
            className={`contact-form ${formClassName}`}
            id="contactForm"
            noValidate
            onSubmit={handleSubmit}
          >
            {isContactServiceConfigured() ? (
              <>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Honeypot</label>
                  <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
                </div>

                {FIELDS.map(renderField)}

                <div className="form-status-wrap">
                  {status === 'success' && (
                    <p className="form-status success" role="status" aria-live="polite">
                      {t.contact.form.success}
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="form-status error" role="alert">
                      {errors.form || t.contact.form.error}
                    </p>
                  )}
                </div>

                {errors.form && status !== 'error' && (
                  <p className="form-status error" role="alert">
                    {errors.form}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary form-submit"
                  disabled={status === 'sending'}
                >
                  <span>{status === 'sending' ? t.contact.form.sending : t.contact.form.submit}</span>
                  {status !== 'sending' && <Icon name="send" size={16} strokeWidth={2} />}
                </button>
              </>
            ) : (
              <p className="form-status error" role="alert">
                {t.contact.form.notConfigured}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}