import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import Button from './Button.jsx'

function OrnamentRule({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-gold-400/60 to-transparent" />
      <svg width="90" height="14" viewBox="0 0 90 14" fill="none" className="text-gold-400">
        <path d="M0 7h30M60 7h30" stroke="currentColor" strokeOpacity=".6" strokeWidth="1" />
        <rect x="41" y="2" width="8" height="10" stroke="currentColor" strokeWidth="1" />
        <path d="M45 1l3 5-3 6-3-6z" fill="currentColor" fillOpacity=".85" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-gold-400/60 to-transparent" />
    </div>
  )
}

export default function About({ onBook }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section id="about" className="pattern-ornament relative overflow-hidden py-24 sm:py-32">
      {/* decorative corner glow */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-400/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Images — asymmetric */}
          <div className="relative lg:col-span-7">
            <motion.div
              initial={reduced ? false : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative"
            >
              <div className="frame-gold relative overflow-hidden rounded-t-[10rem] rounded-b-2xl">
                <img
                  src="/images/feast.jpg"
                  alt="Restoranda bayramona dasturxon"
                  loading="lazy"
                  className="h-[420px] w-full object-cover transition-transform duration-[1400ms] hover:scale-105 sm:h-[540px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
              </div>

              {/* small overlapping decorative image */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="absolute -bottom-10 -right-2 hidden w-56 overflow-hidden rounded-2xl border border-gold-400/30 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:block lg:-right-10 lg:w-64"
              >
                <img src="/images/kazan.jpg" alt="Qozonda pishayotgan osh" loading="lazy" className="h-56 w-full object-cover lg:h-64" />
              </motion.div>
            </motion.div>
          </div>

          {/* Text */}
          <div className="lg:col-span-5">
            <motion.span
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" aria-hidden="true" />
              {t('about.kicker')}
            </motion.span>

            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-5 font-display text-4xl font-semibold leading-[1.12] text-cream-50 sm:text-5xl"
            >
              {t('about.title')}
            </motion.h2>

            <motion.div
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-6 h-px w-40 origin-left bg-gradient-to-r from-gold-400 to-transparent"
              aria-hidden="true"
            />

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 font-display text-xl italic leading-relaxed text-gold-300 sm:text-2xl"
            >
              {t('about.text')}
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-5 text-base leading-relaxed text-cream-50/65"
            >
              {t('about.detail')}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8"
            >
              <Button variant="outline" onClick={onBook}>
                {t('about.explore')}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>

            <OrnamentRule className="mt-12 max-w-sm" />
          </div>
        </div>
      </div>
    </section>
  )
}