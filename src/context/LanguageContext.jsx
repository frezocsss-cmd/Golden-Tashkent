import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './languageContext.js'
import { translations } from '../data/translations.js'

const STORAGE_KEY = 'golden-tashkent-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && translations[saved]) return saved
    } catch {
      /* ignore */
    }
    return 'uz'
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang
  }, [lang])

  const t = useCallback(
    (key) => {
      const path = key.split('.')
      let node = translations[lang]
      for (const part of path) {
        if (node == null) return key
        node = node[part]
      }
      return node ?? key
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}