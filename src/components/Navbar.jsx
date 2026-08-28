import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Diamond, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import { useScrollProgress, useScrollThreshold, useSectionScroll } from '../hooks/useScroll.js'
import Button from './Button.jsx'

const SECTIONS = ['home', 'menu', 'gallery', 'about', 'contact']

function NavLogo({ onClick }) {
  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        onClick?.()
      }}
      className="group flex items-center gap-3 focus-gold"
      aria-label="Golden Tashkent — bosh sahifa"
    >
      <Diamond className="h-6 w-6 text-gold-400 transition-transform duration-500 group-hover:rotate-45" />
      <span className="flex flex-col items-start leading-none">
        <span className="font-display text-lg font-semibold tracking-[0.14em] text-cream-50 sm:text-xl">
          GOLDEN
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.5em] text-gold-400">
          Tashkent
        </span>
      </span>
    </button>
  )
}

export default function Navbar({ onBook }) {
  const { t, lang, setLang } = useLanguage()
  const scrolled = useScrollThreshold(40)
  const progress = useScrollProgress()
  const reduced = useReducedMotion()
  const scrollTo = useSectionScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const ids = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const go = (id) => {
    setMenuOpen(false)
    requestAnimationFrame(() => scrollTo(id))
  }

  const navItem = (id) => {
    const labels = { home: t('nav.home'), menu: t('nav.menu'), gallery: t('nav.gallery'), about: t('nav.about'), contact: t('nav.contact') }
    const isActive = active === id
    return (
      <button
        key={id}
        type="button"
        onClick={() => go(id)}
        className={`group relative px-1 py-2 text-sm font-medium tracking-wide transition-colors duration-300 focus-gold ${
          isActive ? 'text-gold-300' : 'text-cream-50/80 hover:text-gold-300'
        }`}
      >
        {labels[id]}
        <span
          className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gradient-to-r from-gold-400 to-gold-200 transition-transform duration-300 ${
            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
          aria-hidden="true"
        />
      </button>
    )
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-dark border-b border-gold-400/15 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)]' : 'border-b border-transparent'
      }`}
    >
      {/* scroll progress */}
      <div
        className="absolute left-0 top-0 h-[2px] bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />

      <nav className="section-shell flex h-18 items-center justify-between py-3" aria-label="Asosiy navigatsiya">
        <NavLogo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {SECTIONS.map((id) => (
            <li key={id}>{navItem(id)}</li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Language switcher */}
          <div
            className="flex items-center rounded-full border border-gold-400/30 p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Tilni tanlash"
          >
            {['uz', 'ru'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors duration-300 focus-gold sm:px-3 sm:py-1.5 ${
                  lang === code ? 'bg-gold-400/20 text-gold-300' : 'text-cream-50/50 hover:text-cream-50'
                }`}
                aria-pressed={lang === code}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Book button — desktop */}
          <Button size="sm" onClick={onBook} className="max-sm:hidden sm:inline-flex animate-glow">
            {t('nav.book')}
          </Button>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((s) => !s)}
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold-400/30 text-gold-300 lg:hidden focus-gold"
            aria-label={menuOpen ? t('menu.close') : t('nav.menu')}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={reduced ? false : { rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={reduced ? undefined : { rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="glass-dark overflow-hidden border-t border-gold-400/10 lg:hidden"
          >
            <div className="section-shell flex flex-col gap-1 py-6">
              {SECTIONS.map((id, i) => (
                <motion.button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  initial={reduced ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                  className={`flex items-center justify-between border-b border-white/5 py-4 text-left font-display text-2xl transition-colors focus-gold ${
                    active === id ? 'text-gold-300' : 'text-cream-50/90 hover:text-gold-300'
                  }`}
                >
                  {t(`nav.${id}`) ?? navItemFallback(id)}
                  <Diamond className="h-4 w-4 text-gold-400/50" />
                </motion.button>
              ))}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mt-4"
              >
                <Button variant="solid" className="w-full" onClick={() => { setMenuOpen(false); onBook() }}>
                  {t('nav.book')}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function navItemFallback(id) {
  const labels = {
    home: 'Bosh sahifa',
    menu: 'Menu',
    gallery: 'Galereya',
    about: 'Biz haqimizda',
    contact: 'Aloqa',
  }
  return labels[id]
}