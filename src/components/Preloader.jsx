import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Preloader() {
  const reduced = useReducedMotion()
  const [done, setDone] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), reduced ? 150 : 1900)
    return () => clearTimeout(timer)
  }, [reduced])

  useEffect(() => {
    if (done) {
      const t2 = setTimeout(() => setRemoved(true), 700)
      return () => clearTimeout(t2)
    }
  }, [done])

  if (removed) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
        exit={reduced ? undefined : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <svg width="72" height="44" viewBox="0 0 72 44" fill="none" aria-hidden="true">
            <motion.path
              d="M23 3l17 38L57 3"
              stroke="#d4af37"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduced ? undefined : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
            />
          </svg>
          <p className="mt-3 font-display text-2xl font-semibold tracking-[0.3em] text-cream-50">GOLDEN</p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.6em] text-gold-400">Tashkent</p>
        </motion.div>

        <motion.div
          className="mt-8 h-px w-40 overflow-hidden bg-gold-400/15"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: 'easeInOut' }}
        >
          <motion.div
            className="h-full w-full bg-gold-400"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}