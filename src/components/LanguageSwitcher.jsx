import { LANGUAGES } from '../i18n/languages'
import { useLanguage } from '../i18n/useLanguage'

// Sélecteur de langue (FR / EN / AR) — trio de boutons.
export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      className={`lang-switcher ${className}`.trim()}
      role="group"
      aria-label={t.nav.language}
    >
      {LANGUAGES.map((language) => (
        <button
          key={language.code}
          type="button"
          className={language.code === lang ? 'active' : ''}
          aria-pressed={language.code === lang}
          title={language.name}
          onClick={() => setLang(language.code)}
        >
          {language.shortName}
        </button>
      ))}
    </div>
  )
}