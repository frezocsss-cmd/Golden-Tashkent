import { motion, useReducedMotion } from 'framer-motion'
import { Clock, MapPin, PhoneCall, Truck } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import InstagramIcon from './icons/InstagramIcon.jsx'
import SectionHeading from './SectionHeading.jsx'

const REST_PHONE = '+998 90 903 85 00 2'
const REST_TEL = '+9989090385002'
const DELIVERY_PHONE = '+998 90 728 00 02'
const DELIVERY_TEL = '+998907280002'
const INSTAGRAM = 'https://instagram.com/toshkent.restaurant'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Contact() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  const cards = [
    {
      icon: PhoneCall,
      label: t('contact.restaurantPhone'),
      lines: [{ text: REST_PHONE, href: `tel:${REST_TEL}` }],
    },
    {
      icon: Truck,
      label: t('contact.deliveryPhone'),
      lines: [{ text: DELIVERY_PHONE, href: `tel:${DELIVERY_TEL}` }],
    },
    {
      icon: Clock,
      label: t('contact.hours'),
      lines: [{ text: t('contact.days'), sub: true }, { text: '09:00 — 23:00' }],
    },
    {
      icon: MapPin,
      label: t('contact.address'),
      lines: [
        {
          text: 'Navbahor tumani, Beshrabot, Navoiy',
          href: 'https://www.google.com/maps/search/?api=1&query=Navbahor+Beshrabot+Navoiy+Uzbekistan',
          external: true,
        },
      ],
    },
    {
      icon: InstagramIcon,
      label: t('contact.instagram'),
      lines: [{ text: '@toshkent.restaurant', href: INSTAGRAM, external: true }],
    },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute inset-0 pattern-ornament" aria-hidden="true" />
      <div className="section-shell relative">
        <SectionHeading kicker={t('contact.kicker')} title={t('contact.title')} />

        <motion.div
          variants={!reduced ? container : undefined}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((card) => (
            <motion.div
              key={card.label}
              variants={!reduced ? item : undefined}
              className="group relative overflow-hidden rounded-lg border border-gold-400/10 bg-ink-800/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/35 hover:shadow-card"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-400/25 bg-ink-900 text-gold-400 transition-transform duration-500 group-hover:scale-110">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream-50/55">{card.label}</h3>
              </div>

              <div className="mt-5 space-y-1.5">
                {card.lines.map((line) =>
                  line.href ? (
                    <a
                      key={line.text}
                      href={line.href}
                      target={line.external ? '_blank' : undefined}
                      rel={line.external ? 'noopener noreferrer' : undefined}
                      className={`block font-display text-lg font-semibold text-gold-300 transition-colors hover:text-gold-200 focus-gold ${
                        line.sub ? 'mt-2 text-sm font-normal text-cream-50/55' : ''
                      }`}
                    >
                      {line.text}
                    </a>
                  ) : (
                    <p
                      key={line.text}
                      className={`font-display text-lg font-semibold text-cream-50 ${
                        line.sub ? 'text-sm font-normal text-cream-50/55' : ''
                      }`}
                    >
                      {line.text}
                    </p>
                  ),
                )}
              </div>

              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}