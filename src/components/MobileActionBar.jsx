import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarCheck, PhoneCall } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'

const REST_TEL = '+9989090385002'

export default function MobileActionBar({ onBook }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const nearBottom = maxScroll - y < 700
      setShow(y > 560 && !nearBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduced ? false : { y: 90 }}
          animate={{ y: 0 }}
          exit={reduced ? undefined : { y: 90 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
        >
          <div className="glass-dark flex items-stretch gap-2 rounded-2xl border border-gold-400/25 p-2 shadow-[0_-6px_40px_-10px_rgba(0,0,0,0.9)]">
            <a
              href={`tel:${REST_TEL}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold-400/40 py-3.5 text-sm font-bold text-cream-50 transition-colors hover:border-gold-300 hover:bg-gold-400/10 focus-gold"
            >
              <PhoneCall className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {t('mobileBar.call')}
            </a>
            <button
              type="button"
              onClick={onBook}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 py-3.5 text-sm font-bold text-ink-950 focus-gold"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {t('mobileBar.book')}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}