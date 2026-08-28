import { motion, useReducedMotion } from 'framer-motion'
import { Clock, MapPin, Soup, Truck, Users } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import SectionHeading from './SectionHeading.jsx'

const icons = [Users, Soup, Clock, Truck, MapPin]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Atmosphere() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="atmosphere-title">
      <div
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-gold-400/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="section-shell relative">
        <SectionHeading kicker={t('atmosphere.kicker')} title={t('atmosphere.title')} />

        <motion.div
          variants={!reduced ? container : undefined}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {t('atmosphere.items').map((f, i) => {
            const Icon = icons[i] || Users
            return (
              <motion.div
                key={f.title}
                variants={!reduced ? item : undefined}
                className="group relative overflow-hidden rounded-lg border border-gold-400/10 bg-ink-800/60 p-7 text-center transition-colors duration-300 hover:border-gold-400/35"
              >
                <div className="relative z-10">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/25 bg-ink-900 text-gold-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-gold-400/10">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-cream-50 transition-colors duration-300 group-hover:text-gold-300">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-50/55">{f.text}</p>
                </div>
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}