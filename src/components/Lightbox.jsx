import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'

export default function Lightbox({ images, index, onClose, onIndexChange }) {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()
  const [dragX, setDragX] = useState(0)
  const touchStart = useRef(null)
  const current = images[index]

  const next = useCallback(() => onIndexChange((index + 1) % images.length), [images.length, index, onIndexChange])
  const prev = useCallback(() => onIndexChange((index - 1 + images.length) % images.length), [images.length, index, onIndexChange])

  useEffect(() => {
    if (!current) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [current, onClose, next, prev])

  if (!current) return null

  const imgAlt = current.alt?.[lang] || t('gallery.title')

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 backdrop-blur-sm"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduced ? undefined : { opacity: 0 }}
        transition={{ duration: 0.3 }}
        role="dialog"
        aria-modal="true"
        aria-label={imgAlt}
        onClick={onClose}
      >
        {/* close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/30 bg-ink-900/70 text-cream-50 transition-colors hover:bg-gold-400/80 hover:text-ink-950 focus-gold"
          aria-label={t('gallery.closeLightbox')}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* prev / next */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/30 bg-ink-900/70 text-cream-50 transition-colors hover:bg-gold-400/80 hover:text-ink-950 focus-gold sm:left-6"
          aria-label={t('gallery.prev')}
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/30 bg-ink-900/70 text-cream-50 transition-colors hover:bg-gold-400/80 hover:text-ink-950 focus-gold sm:right-6"
          aria-label={t('gallery.next')}
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* image with swipe */}
        <div
          className="h-full w-full select-none"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={(e) => {
            touchStart.current = e.touches[0].clientX
            setDragX(0)
          }}
          onTouchMove={(e) => {
            if (touchStart.current == null) return
            setDragX(e.touches[0].clientX - touchStart.current)
          }}
          onTouchEnd={() => {
            if (Math.abs(dragX) > 70) (dragX < 0 ? next : prev)()
            setDragX(0)
            touchStart.current = null
          }}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              className="flex h-full w-full"
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, x: dragX }}
              exit={reduced ? undefined : { opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <img
                src={current.src}
                alt={imgAlt}
                className="mx-auto my-auto max-h-[86svh] w-auto max-w-full rounded-sm object-contain shadow-2xl"
                style={{ touchAction: 'pan-y' }}
              />
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* counter */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-gold-400/30 bg-ink-900/80 px-4 py-1.5 text-xs tracking-widest text-gold-300">
          {index + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}