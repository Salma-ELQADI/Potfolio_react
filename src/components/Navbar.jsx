import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { NAV_IDS, NAV_ICONS } from '../constants'
import useActiveSection from '../hooks/useActiveSection'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'
import Icon from './Icon'

// En-tête fixe : logo, liens de navigation, commutateurs (thème + langue) et bouton hamburger.
export default function Navbar({ menuOpen, onToggleMenu }) {
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection()
  const { t } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <nav aria-label="Primary">
        <a href="#home" className="logo" aria-label={t.nav.home}>
          <span className="logo-text">Salma ELQADI</span>
        </a>

        <ul className="nav-links">
          {NAV_IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={activeSection === id ? 'active' : ''}
                aria-current={activeSection === id ? 'true' : undefined}
              >
                <Icon name={NAV_ICONS[id]} size={14} aria-hidden="true" />
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-controls">
          <ThemeToggle />
          <LanguageSwitcher />
          <button
            className={`hamburger${menuOpen ? ' active' : ''}`}
            type="button"
            aria-label={menuOpen ? t.nav.close : t.nav.menu}
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
            onClick={onToggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  )
}