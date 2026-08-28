import { motion } from 'framer-motion'

/**
 * Eyebrow kicker + oversized display heading + animated gold rule.
 */
export default function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto text-center' : 'text-left'} max-w-3xl ${className}`}
    >
      {kicker && (
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" aria-hidden="true" />
          {kicker}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-400" aria-hidden="true" />
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-4 font-display text-3xl font-semibold leading-tight text-cream-50 sm:text-4xl md:text-5xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-base text-cream-50/60 sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, delay: 0.25 }}
        aria-hidden="true"
        className={`mt-6 h-px w-28 origin-center bg-gradient-to-r from-transparent via-gold-400 to-transparent ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  )
}