import { Clock, Diamond, MapPin, PhoneCall } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'
import InstagramIcon from './icons/InstagramIcon.jsx'
import { useSectionScroll } from '../hooks/useScroll.js'

const REST_PHONE = '+998 90 903 85 00 2'
const REST_TEL = '+9989090385002'
const INSTAGRAM = 'https://instagram.com/toshkent.restaurant'
const LINKS = ['home', 'menu', 'gallery', 'about', 'contact']

export default function Footer() {
  const { t, lang, setLang } = useLanguage()
  const scrollTo = useSectionScroll()

  return (
    <footer className="relative border-t border-gold-400/15 bg-ink-900/60">
      <div className="pointer-events-none absolute inset-0 pattern-ornament opacity-60" aria-hidden="true" />
      <div className="section-shell relative">
        {/* top */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Diamond className="h-6 w-6 text-gold-400" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-[0.14em] text-cream-50">GOLDEN</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.5em] text-gold-400">Tashkent</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-50/55">{t('footer.tagline')}</p>

            {/* lang switch */}
            <div
              className="mt-6 inline-flex items-center rounded-full border border-gold-400/30 p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Tilni tanlash"
            >
              {['uz', 'ru'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-4 py-1.5 uppercase tracking-wider transition-colors duration-300 focus-gold ${
                    lang === code ? 'bg-gold-400/20 text-gold-300' : 'text-cream-50/50 hover:text-cream-50'
                  }`}
                  aria-pressed={lang === code}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* links */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">{t('footer.quickLinks')}</h3>
            <ul className="mt-5 space-y-3">
              {LINKS.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(id)}
                    className="text-sm text-cream-50/65 transition-colors hover:text-gold-300 focus-gold"
                  >
                    {t(`nav.${id}`)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* contacts */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">{t('footer.contacts')}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={`tel:${REST_TEL}`} className="flex items-center gap-2 text-cream-50/65 transition-colors hover:text-gold-300 focus-gold">
                  <PhoneCall className="h-4 w-4 text-gold-400/70" aria-hidden="true" />
                  {REST_PHONE}
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Navbahor+Beshrabot+Navoiy+Uzbekistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-cream-50/65 transition-colors hover:text-gold-300 focus-gold"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/70" aria-hidden="true" />
                  Navbahor tumani, Beshrabot, Navoiy
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream-50/65 transition-colors hover:text-gold-300 focus-gold"
                >
                  <InstagramIcon className="h-4 w-4 text-gold-400/70" />
                  @toshkent.restaurant
                </a>
              </li>
            </ul>
          </div>

          {/* schedule */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">{t('footer.schedule')}</h3>
            <ul className="mt-5 space-y-3 text-sm text-cream-50/65">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold-400/70" aria-hidden="true" />
                {t('footer.hoursWeek')}
              </li>
              <li className="font-display text-xl font-semibold text-cream-50">09:00 — 23:00</li>
            </ul>
          </div>
        </div>

        {/* bottom */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gold-400/10 py-6 text-xs text-cream-50/40 sm:flex-row">
          <p>
            © 2026 Golden Tashkent. {t('footer.rights')}
          </p>
          <p className="flex items-center gap-2">Golden Tashkent</p>
        </div>
      </div>
    </footer>
  )
}