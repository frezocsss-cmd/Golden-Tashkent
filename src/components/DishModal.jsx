import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Flame, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import { formatPrice } from '../data/menu.js'
import Button from './Button.jsx'

const DELIVERY_PHONE = '+998907280002'

/**
 * Image gallery inside the dish modal. Keyed by dish id at the call site so all
 * internal state resets naturally between dishes.
 */
function DishGallery({ item, lang, t }) {
  const reduced = useReducedMotion()
  const images = item.images?.length ? item.images : [item.image]
  const count = images.length
  const [imgIndex, setImgIndex] = useState(0)
  const src = images[Math.min(imgIndex, count - 1)]

  return (
    <div className="relative h-56 shrink-0 sm:h-72">
      <AnimatePresence mode="wait">
        <motion.img
          key={imgIndex}
          src={src}
          alt={`${item.name[lang]} — ${imgIndex + 1}`}
          initial={reduced ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-ink-900/30" />

      {item.popular && (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold-400/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
          <Flame className="h-3 w-3" aria-hidden="true" />
          {t('menu.popular')}
        </span>
      )}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => setImgIndex((i) => (i - 1 + count) % count)}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/60 text-cream-50 backdrop-blur-sm transition-colors hover:bg-gold-400/80 hover:text-ink-950 focus-gold"
            aria-label={t('gallery.prev')}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setImgIndex((i) => (i + 1) % count)}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/60 text-cream-50 backdrop-blur-sm transition-colors hover:bg-gold-400/80 hover:text-ink-950 focus-gold"
            aria-label={t('gallery.next')}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setImgIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 focus-gold ${
                  i === imgIndex ? 'w-5 bg-gold-400' : 'w-1.5 bg-cream-50/40'
                }`}
                aria-label={`Rasm ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function DishModal({ item, onClose }) {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!item) return undefined

    triggerRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    const timer = setTimeout(() => dialogRef.current?.querySelector('button, [href], a')?.focus?.(), 80)

    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus?.()
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={item.name[lang]}
          initial={reduced ? false : { opacity: 0 }}
          animate={reduced ? false : { opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/90 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            initial={reduced ? false : { opacity: 0, scale: 0.92, y: 30 }}
            animate={reduced ? false : { opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-gold-400/20 bg-ink-900 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-xl"
            tabIndex={-1}
            role="document"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ink-950/70 text-cream-50 backdrop-blur-sm transition-colors hover:bg-gold-400/80 hover:text-ink-950 focus-gold"
              aria-label={t('menu.close')}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <DishGallery key={item.id} item={item} lang={lang} t={t} />

            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-400/70">
                {t(`menu.categories.${item.category}`)}
              </span>
              <h3 className="mt-1 font-display text-3xl font-semibold text-cream-50">{item.name[lang]}</h3>
              <p className="mt-3 text-base leading-relaxed text-cream-50/70">{item.desc[lang]}</p>

              <div className="my-6 flex items-center gap-4">
                <div className="flex items-center gap-2 font-display text-3xl font-semibold text-gold-300">
                  {formatPrice(item.price)}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="flex-1 animate-glow"
                  onClick={() => (window.location.href = `tel:${DELIVERY_PHONE}`)}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {t('menu.order')}
                </Button>
              </div>

              {!item.images?.length && <p className="mt-4 text-xs text-cream-50/40">{t('dish.noGallery')}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}