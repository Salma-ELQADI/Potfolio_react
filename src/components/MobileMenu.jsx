import { useLanguage } from '../i18n/useLanguage'
import { NAV_IDS, NAV_ICONS } from '../constants'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'
import Icon from './Icon'

// Menu de navigation mobile (panneau latéral) + contrôles langue / thème.
export default function MobileMenu({ open, onClose }) {
  const { t } = useLanguage()

  return (
    <>
      <div
        className={`mobile-backdrop${open ? ' open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="mobileMenu"
        className={`mobile-menu${open ? ' open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menu mobile">
          <ul>
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="mobile-link" onClick={onClose}>
                  <Icon name={NAV_ICONS[id]} size={18} aria-hidden="true" />
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-actions">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </>
  )
}