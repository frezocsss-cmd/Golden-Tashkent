import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import { galleryCategories, galleryImages } from '../data/gallery.js'
import Lightbox from './Lightbox.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Gallery() {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()
  const [category, setCategory] = useState('barchasi')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const images = useMemo(
    () => (category === 'barchasi' ? galleryImages : galleryImages.filter((i) => i.category === category)),
    [category],
  )

  const openLightbox = (index) => setLightboxIndex(index)

  return (
    <section id="gallery" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-gold-400/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="section-shell relative">
        <SectionHeading
          kicker={t('gallery.kicker')}
          title={t('gallery.title')}
          subtitle={t('gallery.subtitle')}
        />

        {/* filter tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 focus-gold ${
                category === cat
                  ? 'border-gold-400 bg-gold-400/15 text-gold-300 shadow-gold'
                  : 'border-gold-400/20 text-cream-50/60 hover:border-gold-400/50 hover:text-gold-300'
              }`}
            >
              {cat === 'barchasi' ? t('gallery.all') : t(`gallery.${cat}`)}
            </button>
          ))}
        </div>

        {/* masonry grid */}
        <motion.div layout className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {images.map((img, i) => (
              <motion.figure
                layout
                key={img.id}
                initial={reduced ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.3) }}
                className="group relative mb-4 break-inside-avoid overflow-hidden rounded-lg border border-gold-400/10"
              >
                <button
                  type="button"
                  className="relative block w-full cursor-pointer focus-gold"
                  onClick={() => openLightbox(i)}
                  aria-label={img.alt[lang]}
                >
                  <img
                    src={img.src}
                    alt={img.alt[lang]}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      img.span === 'tall' ? 'aspect-[3/4]' : img.span === 'wide' ? 'aspect-[4/3]' : 'aspect-square'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-0 flex items-end justify-between p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span className="line-clamp-2 max-w-[70%] text-left text-xs font-medium text-cream-50/90">
                      {img.alt[lang]}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400/90 text-ink-950">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </section>
  )
}