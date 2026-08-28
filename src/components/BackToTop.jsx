import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'

export default function BackToTop() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: 20 }}
          whileHover={reduced ? undefined : { y: -3 }}
          className="fixed bottom-6 right-5 z-40 hidden h-12 w-12 items-center justify-center rounded-full border border-gold-400/40 bg-ink-900/80 text-gold-300 backdrop-blur-sm transition-colors hover:bg-gold-400 hover:text-ink-950 sm:flex"
          aria-label={t('backToTop')}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}