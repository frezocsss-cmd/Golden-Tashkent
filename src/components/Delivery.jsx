import { motion, useReducedMotion } from 'framer-motion'
import { Bike, Clock, PhoneCall } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import Button from './Button.jsx'

const DELIVERY_PHONE = '+998 90 728 00 02'
const DELIVERY_TEL = '+998907280002'

export default function Delivery() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="delivery-title">
      <div className="pointer-events-none absolute inset-0 pattern-ornament" aria-hidden="true" />
      <div className="section-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* text */}
          <div>
            <motion.span
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" aria-hidden="true" />
              {t('delivery.kicker')}
            </motion.span>

            <motion.h2
              id="delivery-title"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-5 font-display text-4xl font-semibold leading-[1.12] text-cream-50 sm:text-5xl"
            >
              {t('delivery.title')}
            </motion.h2>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-cream-50/65"
            >
              {t('delivery.text')}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a href={`tel:${DELIVERY_TEL}`} className="inline-block">
                <Button size="lg" variant="outline" className="animate-glow">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  {t('delivery.cta')}
                </Button>
              </a>
              <a
                href={`tel:${DELIVERY_TEL}`}
                className="font-display text-xl font-semibold tracking-wide text-gold-300 transition-colors hover:text-gold-200 focus-gold sm:text-2xl"
              >
                {DELIVERY_PHONE}
              </a>
            </motion.div>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-6 inline-flex items-center gap-2 text-sm text-cream-50/50"
            >
              <Clock className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {t('delivery.hours')}
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-2 text-xs italic text-cream-50/35"
            >
              {t('delivery.note')}
            </motion.p>
          </div>

          {/* animated visual */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden rounded-2xl border border-gold-400/20 bg-ink-800/60 px-6 py-10 sm:px-10"
          >
            <div className="absolute inset-x-10 top-1/2 border-t border-dashed border-gold-400/25" aria-hidden="true" />

            {/* moving delivery icon */}
            <div className="relative flex justify-between">
              <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/40 bg-ink-900 text-gold-400">
                <motion.span
                  animate={reduced ? undefined : { scale: [1, 1.18, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center justify-center"
                >
                  <PhoneCall className="h-7 w-7" aria-hidden="true" />
                </motion.span>
              </span>

              <motion.div
                aria-hidden="true"
                className="absolute left-16 right-16 top-1/2 -translate-y-1/2"
                initial={false}
                animate={reduced ? undefined : {
                  x: ['0%', 'calc(100% - 320px)', '0%'],
                }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Bike className="h-7 w-7 -translate-x-1/2 text-gold-400" />
              </motion.div>

              <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/40 bg-ink-900 text-gold-400">
                <motion.span
                  animate={reduced ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img src="/images/osh.jpg" alt="" className="h-10 w-10 rounded-full object-cover" />
                </motion.span>
              </span>
            </div>

            <div className="relative z-10 mt-8 text-center">
              <p className="font-display text-2xl font-semibold text-cream-50">{DELIVERY_PHONE}</p>
              <p className="mt-1 text-sm text-cream-50/50">{t('delivery.hours')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}