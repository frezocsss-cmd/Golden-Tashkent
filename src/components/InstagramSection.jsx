import { motion, useReducedMotion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import InstagramIcon from './icons/InstagramIcon.jsx'
import Button from './Button.jsx'

const INSTAGRAM = 'https://instagram.com/toshkent.restaurant'

const posts = [
  { src: '/images/osh.jpg', altKey: 'g1' },
  { src: '/images/interior.jpg', altKey: 'g2' },
  { src: '/images/shashlik.jpg', altKey: 'g3' },
  { src: '/images/manti.jpg', altKey: 'g6' },
  { src: '/images/table.jpg', altKey: 'g5' },
  { src: '/images/somsa.jpg', altKey: 'g9' },
]

export default function InstagramSection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="instagram-title">
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold-400/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="section-shell relative">
        <div className="text-center">
          <motion.span
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400"
          >
            <InstagramIcon className="h-4 w-4" />
            {t('instagram.kicker')}
          </motion.span>
          <motion.h2
            id="instagram-title"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-semibold text-cream-50 sm:text-5xl"
          >
            {t('instagram.title')}
          </motion.h2>
          <motion.a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 inline-block font-display text-xl font-medium text-gold-300 transition-colors hover:text-gold-200 focus-gold"
          >
            @toshkent.restaurant
          </motion.a>
        </div>

        {/* 6-card grid */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {posts.map((post) => (
            <a
              key={post.altKey}
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-lg border border-gold-400/10 focus-gold"
              aria-label={`@toshkent.restaurant — ${t('instagram.view')}`}
            >
              <img
                src={post.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute inset-0 flex items-center justify-center text-gold-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <InstagramIcon className="h-7 w-7" />
              </span>
              <span className="absolute right-2 top-2 text-gold-300/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Lock className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-block">
            <Button size="lg" variant="outline" className="animate-glow">
              <InstagramIcon className="h-5 w-5" />
              {t('instagram.follow')}
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}