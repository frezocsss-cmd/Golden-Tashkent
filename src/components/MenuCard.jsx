import { motion, useReducedMotion } from 'framer-motion'
import { Flame } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import { formatPrice } from '../data/menu.js'

export default function MenuCard({ item, index, onSelect }) {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <motion.article
      layout
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: reduced ? 0 : Math.min(index * 0.05, 0.4), ease: 'easeOut' }}
      whileHover={reduced ? undefined : { y: -6 }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-lg border border-gold-400/10 bg-ink-800/70 transition-colors duration-300 hover:border-gold-400/35 hover:bg-ink-800"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(item)
        }
      }}
      aria-label={`${item.name[lang]} — ${formatPrice(item.price)}`}
    >
      {/* image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.name[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-800 via-ink-800/20 to-transparent" />

        {item.popular && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold-400/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
            <Flame className="h-3 w-3" aria-hidden="true" />
            {t('menu.popular')}
          </span>
        )}

        {/* price pill */}
        <span className="absolute bottom-3 right-3 rounded-sm border border-gold-400/40 bg-ink-950/80 px-3 py-1.5 text-sm font-bold text-gold-300 backdrop-blur-sm">
          {formatPrice(item.price)}
        </span>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-cream-50 transition-colors duration-300 group-hover:text-gold-300">
          {item.name[lang]}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream-50/55">{item.desc[lang]}</p>

        <div className="mt-4 flex items-center justify-between border-t border-gold-400/10 pt-4">
          <span className="text-[11px] uppercase tracking-[0.25em] text-cream-50/35">
            {t(`menu.categories.${item.category}`)}
          </span>
          <span className="text-xs font-semibold text-gold-400/80 opacity-0 transition-all duration-300 group-hover:opacity-100">
            +&nbsp;
          </span>
        </div>
      </div>
      {/* bottom gold line */}
      <span
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </motion.article>
  )
}