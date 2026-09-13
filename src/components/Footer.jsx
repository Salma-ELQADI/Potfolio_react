import { useLanguage } from '../i18n/useLanguage'
import { contact } from '../data/portfolio'
import Icon from './Icon'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer>
      <div className="container footer-content">
        <div className="footer-brand">
          <p className="footer-logo">{t.footer.logo}</p>
          <p className="footer-made">{t.footer.madeWith}</p>
        </div>

        <div className="footer-socials">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <Icon name="github" />
          </a>
          <a href={`mailto:${contact.email}`} aria-label="Email" title="Email">
            <Icon name="mail" strokeWidth={2} />
          </a>
        </div>

        <p className="footer-copy">{t.footer.copy}</p>

        <a href="#home" className="back-to-top" aria-label={t.nav.backToTop}>
          <Icon name="chevron" strokeWidth={2} />
        </a>
      </div>
    </footer>
  )
}