import { motion, useReducedMotion } from 'framer-motion'
import { Check, ConciergeBell } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import Button from './Button.jsx'

export default function Cabins({ onBook }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="cabins-title">
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* image */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1 }}
            className="relative order-2 lg:order-1"
          >
            <div className="frame-gold relative overflow-hidden rounded-2xl">
              <img
                src="/images/interior.jpg"
                alt={t('cabins.title')}
                loading="lazy"
                className="h-[440px] w-full object-cover transition-transform duration-[1400ms] hover:scale-105 sm:h-[520px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" />
              {/* badge */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-lg border border-gold-400/30 bg-ink-950/70 p-4 backdrop-blur-sm">
                <ConciergeBell className="h-6 w-6 shrink-0 text-gold-400" aria-hidden="true" />
                <p className="text-sm text-cream-50/85">{t('cabins.kicker')}</p>
              </div>
            </div>
          </motion.div>

          {/* text */}
          <div className="order-1 lg:order-2">
            <motion.span
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" aria-hidden="true" />
              {t('cabins.kicker')}
            </motion.span>

            <motion.h2
              id="cabins-title"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-5 font-display text-4xl font-semibold leading-[1.12] text-cream-50 sm:text-5xl"
            >
              {t('cabins.title')}
            </motion.h2>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-5 text-base leading-relaxed text-cream-50/65"
            >
              {t('cabins.text')}
            </motion.p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {t('cabins.points').map((point, i) => (
                <motion.li
                  key={point}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="flex items-center gap-3 text-sm text-cream-50/80"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {point}
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10"
            >
              <Button size="lg" onClick={onBook} className="animate-glow">
                {t('cabins.cta')}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}