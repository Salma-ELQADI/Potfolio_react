import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'

// En-tête fixe : logo, liens de navigation et bouton hamburger.
// `menuOpen` et `onToggleMenu` viennent de App (état partagé avec le menu mobile).
export default function Navbar({ menuOpen, onToggleMenu }) {
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <nav>
        <a href="#home" className="logo">
          <span className="logo-text">Salma ELQADI</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                data-text={link.label}
                style={activeSection === link.id ? { color: 'var(--gold)' } : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger${menuOpen ? ' active' : ''}`}
          id="hamburger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>
  )
}
