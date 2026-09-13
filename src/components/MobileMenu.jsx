import { navLinks } from '../data/portfolio'

// Menu de navigation mobile (panneau latéral).
// `open` contrôle son ouverture, `onClose` le referme au clic sur un lien.
export default function MobileMenu({ open, onClose }) {
  return (
    <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
      <ul>
        {navLinks.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} className="mobile-link" onClick={onClose}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
