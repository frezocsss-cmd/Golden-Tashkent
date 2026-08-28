import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import Button from './Button.jsx'

function GoldParticles({ count = 14 }) {
  const reduced = useReducedMotion()
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 137.5) % 100}%`,
        delay: `${(i * 0.5) % 6}s`,
        duration: `${6 + (i % 5)}s`,
        size: 2 + ((i * 3) % 4),
      })),
    [count],
  )

  if (reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-full rounded-full bg-gold-300"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            filter: 'blur(0.5px)',
            boxShadow: '0 0 8px rgba(212,175,55,0.7)',
          }}
          animate={{ y: ['0vh', '-110vh'], opacity: [0, 0.9, 0] }}
          transition={{
            duration: Number(p.duration),
            delay: Number(p.delay),
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

export default function SignatureDish({ onBook }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section className="relative py-24 sm:py-32" aria-label={t('signature.title')}>
      <div className="section-shell">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1 }}
          className="frame-gold relative overflow-hidden rounded-[2rem] border border-gold-400/25"
        >
          {/* background image with slow zoom */}
          <motion.img
            src="/images/osh.jpg"
            alt={t('signature.title')}
            loading="lazy"
            className="h-[560px] w-full object-cover sm:h-[640px] lg:h-[720px]"
            initial={reduced ? undefined : { scale: 1.05 }}
            whileInView={{ scale: reduced ? 1 : 1.12 }}
            viewport={{ once: true }}
            transition={{ duration: 14, ease: 'linear' }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/50 to-ink-950/30"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-ink-950/40" aria-hidden="true" />

          <GoldParticles />

          {/* inner gold frame */}
          <div className="pointer-events-none absolute inset-4 rounded-3xl border border-gold-400/25 sm:inset-6" aria-hidden="true" />

          {/* content */}
          <div className="relative z-10 flex h-full min-h-[560px] flex-col items-start justify-center gap-6 px-8 py-16 sm:min-h-[640px] sm:px-14 lg:min-h-[720px] lg:px-20">
            <motion.span
              initial={reduced ? false : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold-300"
            >
              <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
              {t('signature.kicker')}
            </motion.span>

            <motion.h2
              initial={reduced ? false : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-display text-5xl font-bold leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl"
            >
              Osh.
              <br />
              <span className="text-gold-gradient italic">{t('restaurantName')}</span>
            </motion.h2>

            <motion.p
              initial={reduced ? false : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="max-w-md text-lg leading-relaxed text-cream-50/75"
            >
              {t('signature.text')}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-2 flex flex-wrap items-center gap-6"
            >
              <span className="font-display text-4xl font-semibold text-gold-300 sm:text-5xl">
                {t('signature.price')}
              </span>
              <Button variant="solid" size="lg" onClick={onBook} className="animate-glow">
                {t('signature.book')}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}