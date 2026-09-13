import { useTheme } from '../context/useTheme'
import { useLanguage } from '../i18n/useLanguage'
import Icon from './Icon'

// Bouton de bascule entre thème sombre et clair.
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      onClick={toggleTheme}
      aria-label={t.nav.theme}
      title={t.nav.theme}
    >
      <Icon name={isLight ? 'moon' : 'sun'} size={18} strokeWidth={2} />
    </button>
  )
}