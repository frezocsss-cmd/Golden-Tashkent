import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CalendarClock, ChevronDown, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import Button from './Button.jsx'

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.35 + i * 0.14, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero({ onBook, onMenu }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : '18%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.12])
  const fadeOut = useTransform(scrollYProgress, [0, 0.65], [1, reduced ? 1 : 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-svh items-center justify-center overflow-hidden"
      aria-label={t('nav.home')}
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <motion.img
          src="/images/hero.jpg"
          alt="Golden Tashkent restoranida bayramona dasturxon"
          initial={reduced ? undefined : { scale: 1.08 }}
          animate={{ scale: 1 }}
          style={!reduced ? { scale: bgScale } : undefined}
          transition={{ duration: 2.4, ease: 'easeOut' }}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/55 to-ink-950" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 via-transparent to-ink-950/60" aria-hidden="true" />

      {/* Content */}
      <motion.div
        style={!reduced ? { opacity: fadeOut } : undefined}
        className="section-shell relative z-10 flex flex-col items-center pb-24 pt-32 text-center"
      >
        <motion.div
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={0}
          className="mb-6 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.5em] text-gold-300 sm:text-xs"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400 sm:w-20" aria-hidden="true" />
          Golden Tashkent
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400 sm:w-20" aria-hidden="true" />
        </motion.div>

        <motion.h1
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={1}
          className="text-gold-gradient font-display text-5xl font-bold leading-[1.05] tracking-[0.02em] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          GOLDEN
        </motion.h1>
        <motion.h2
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={2}
          className="mt-2 font-display text-3xl font-medium italic tracking-[0.35em] text-cream-50 sm:text-4xl md:text-5xl"
        >
          TASHKENT
        </motion.h2>

        {/* gold line animation */}
        <motion.div
          initial={reduced ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.9, ease: 'easeOut' }}
          className="my-7 h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold-400 to-transparent sm:w-56"
          aria-hidden="true"
        />

        <motion.p
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={3}
          className="max-w-2xl font-display text-2xl leading-snug text-cream-50 sm:text-3xl md:text-[2.2rem]"
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.p
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={4}
          className="mt-5 max-w-xl text-base text-cream-50/70 sm:text-lg"
        >
          {t('hero.description')}
        </motion.p>

        <motion.div
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={5}
          className="mt-10 flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-center"
        >
          <Button variant="solid" size="lg" onClick={onMenu}>
            {t('hero.menu')}
          </Button>
          <Button variant="outline" size="lg" onClick={onBook}>
            {t('hero.book')}
          </Button>
        </motion.div>

        {/* meta row */}
        <motion.div
          variants={!reduced ? rise : undefined}
          initial={reduced ? false : 'hidden'}
          animate="show"
          custom={6}
          className="mt-12 flex flex-col items-center gap-3 text-sm text-cream-50/70 sm:flex-row sm:gap-8"
        >
          <span className="inline-flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-gold-400" aria-hidden="true" />
            {t('hero.hours')}
          </span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
            {t('hero.location')}
          </span>
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.button
        type="button"
        onClick={() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-cream-50/60 transition-colors hover:text-gold-300 focus-gold sm:bottom-10"
        aria-label={t('hero.scroll')}
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">{t('hero.scroll')}</span>
        <ChevronDown className="h-5 w-5 animate-scroll-cue" aria-hidden="true" />
      </motion.button>
    </section>
  )
}