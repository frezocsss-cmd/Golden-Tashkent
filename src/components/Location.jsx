import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, MapPin, Navigation, PhoneCall } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import Button from './Button.jsx'

const MAPS_EMBED =
  'https://maps.google.com/maps?q=Navbahor%2C+Beshrabot%2C+Navoiy%2C+Uzbekistan&t=&z=13&ie=UTF8&iwloc=&output=embed'
const MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Navbahor+Beshrabot+Navoiy+Uzbekistan'
const REST_PHONE = '+998 90 903 85 00 2'
const REST_TEL = '+9989090385002'

export default function Location() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section id="location" className="relative py-24 sm:py-32" aria-labelledby="location-title">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* info side */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" aria-hidden="true" />
              {t('location.kicker')}
            </span>
            <h2 id="location-title" className="mt-4 font-display text-4xl font-semibold text-cream-50 sm:text-5xl">
              {t('location.title')}
            </h2>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/30 bg-ink-900 text-gold-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-cream-50">{t('contact.address')}</p>
                  <p className="mt-1 text-sm text-cream-50/55">{t('location.text')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/30 bg-ink-900 text-gold-400">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-cream-50">{t('contact.restaurantPhone')}</p>
                  <a href={`tel:${REST_TEL}`} className="mt-1 block text-sm text-gold-300 transition-colors hover:text-gold-200 focus-gold">
                    {REST_PHONE}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button variant="solid">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  {t('location.directions')}
                </Button>
              </a>
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button variant="outline">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {t('location.openMap')}
                </Button>
              </a>
            </div>
          </motion.div>

          {/* map */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-3"
          >
            <div className="frame-gold relative h-full min-h-[320px] overflow-hidden rounded-2xl">
              <iframe
                title={t('location.address')}
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                style={{ filter: 'invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.9) contrast(1.05)' }}
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold-400/25" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/70 to-transparent p-5 pb-6">
                <p className="flex items-center gap-2 text-sm text-cream-50">
                  <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  {t('location.address')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}