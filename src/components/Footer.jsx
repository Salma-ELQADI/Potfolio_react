import { footer } from '../data/portfolio'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer>
      <div className="container footer-content">
        <p className="footer-logo">{footer.logo}</p>
        <p className="footer-copy">{footer.copy}</p>
        <a href="#home" className="back-to-top" aria-label="Retour en haut">
          <Icon name="chevron" strokeWidth={2} />
        </a>
      </div>
    </footer>
  )
}
