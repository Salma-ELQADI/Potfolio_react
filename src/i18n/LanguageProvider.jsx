import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './LanguageContext'
import { DEFAULT_LANG, TRANSLATIONS, deepMerge, getInitialLang, LANGUAGES } from './languages'
import fr from './fr'

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)
  const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'ltr'

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', dir)
    const meta = TRANSLATIONS[lang]?.meta
    if (meta?.title) document.title = meta.title
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang, dir])

  const t = useMemo(
    () => (lang === DEFAULT_LANG ? fr : deepMerge(fr, TRANSLATIONS[lang])),
    [lang],
  )

  const value = useMemo(() => ({ lang, dir, setLang, t }), [lang, dir, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}