import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import { menuCategories, menuItems } from '../data/menu.js'
import MenuCard from './MenuCard.jsx'
import DishModal from './DishModal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Menu() {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menuItems.filter((item) => {
      const inCat = category === 'all' || item.category === category
      if (!inCat) return false
      if (!q) return true
      return (
        item.name[lang].toLowerCase().includes(q) ||
        item.desc[lang].toLowerCase().includes(q) ||
        item.name.ru.toLowerCase().includes(q) ||
        item.name.uz.toLowerCase().includes(q)
      )
    })
  }, [category, query, lang])

  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-gold-400/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="section-shell relative">
        <SectionHeading kicker={t('menu.kicker')} title={t('menu.title')} subtitle={t('menu.subtitle')} />

        {/* controls */}
        <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* tabs */}
          <div
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:flex-wrap"
            role="tablist"
            aria-label={t('menu.title')}
          >
            {['all', ...menuCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 focus-gold ${
                  category === cat
                    ? 'border-gold-400 bg-gold-400/15 text-gold-300 shadow-gold'
                    : 'border-gold-400/20 text-cream-50/60 hover:border-gold-400/50 hover:text-gold-300'
                }`}
              >
                {cat === 'all' ? t('menu.all') : t(`menu.categories.${cat}`)}
              </button>
            ))}
          </div>

          {/* search */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400/70" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('menu.search')}
              aria-label={t('menu.search')}
              className="w-full rounded-full border border-gold-400/20 bg-ink-800/70 py-3 pl-11 pr-11 text-sm text-cream-50 placeholder:text-cream-50/35 focus:border-gold-400/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-cream-50/50 hover:text-gold-300 focus-gold"
                aria-label="Tozalash"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* demo notice */}
        <p className="mt-4 text-xs italic text-cream-50/35">{t('menu.demo')}</p>

        {/* grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} onSelect={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center text-cream-50/50"
          >
            {query ? `«${query}» — ${t('menu.search')}` : t('menu.all')}
          </motion.p>
        )}
      </div>

      <DishModal item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}