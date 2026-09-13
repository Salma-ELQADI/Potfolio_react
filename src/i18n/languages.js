import fr from './fr'
import en from './en'
import ar from './ar'

export const TRANSLATIONS = { fr, en, ar }

export const LANGUAGES = [
  { code: 'fr', dir: 'ltr', name: fr.meta.name, shortName: fr.meta.shortName },
  { code: 'en', dir: 'ltr', name: en.meta.name, shortName: en.meta.shortName },
  { code: 'ar', dir: 'rtl', name: ar.meta.name, shortName: ar.meta.shortName },
]

export const DEFAULT_LANG = 'fr'
export const LANG_KEY = 'lang'

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

// Deep merge where arrays and primitives from `override` win over `base`.
// Used so a missing key in a language falls back to French.
export function deepMerge(base, override) {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return override === undefined ? base : override
  }
  const result = { ...base }
  for (const key of Object.keys(override)) {
    result[key] = deepMerge(base[key], override[key])
  }
  return result
}

export function getInitialLang() {
  if (typeof window !== 'undefined') {
    const htmlLang = document.documentElement.getAttribute('lang')
    if (TRANSLATIONS[htmlLang]) return htmlLang
    try {
      const stored = localStorage.getItem(LANG_KEY)
      if (TRANSLATIONS[stored]) return stored
    } catch {
      /* ignore */
    }
  }
  return DEFAULT_LANG
}