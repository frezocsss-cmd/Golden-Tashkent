import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Loader2, Users, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import { useModal } from '../hooks/useModal.js'
import { submitReservation } from '../services/reservation.js'
import Button from './Button.jsx'

const STATUS = { idle: 'idle', submitting: 'submitting', success: 'success' }

const initialForm = { name: '', phone: '', date: '', time: '', guests: '2', comment: '' }

export default function ReservationModal({ open, onClose }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const { isOpen, open: openInternal, close, modalRef } = useModal(false)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(STATUS.idle)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (open) openInternal()
    else close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Notify the parent only when the dialog was open and gets dismissed
  // from within (ESC, backdrop, X) — never on the parent's own open/close.
  useEffect(() => {
    if (wasOpenRef.current && !isOpen && open) onClose?.()
    wasOpenRef.current = isOpen
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, open])

  // Reset the form whenever the dialog reopens.
  useEffect(() => {
    if (open) {
      setForm(initialForm)
      setErrors({})
      setStatus(STATUS.idle)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const today = new Date().toISOString().split('T')[0]

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = t('reservation.errorName')
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) e.phone = t('reservation.errorPhone')
    if (!form.date) e.date = t('reservation.errorDate')
    if (!form.time) e.time = t('reservation.errorTime')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus(STATUS.submitting)
    try {
      await submitReservation({ ...form, language: 'uz' })
      setStatus(STATUS.success)
    } catch {
      // TODO: surface a human-readable error (t('errors.generic')) once API is wired
      setStatus(STATUS.idle)
    }
  }

  const fieldClass = (hasError) =>
    `w-full rounded-md border bg-ink-950/60 px-4 py-3 text-sm text-cream-50 placeholder:text-cream-50/30 focus:outline-none transition-colors duration-300 ${
      hasError ? 'border-red-400/70 focus:border-red-400' : 'border-gold-400/20 focus:border-gold-400/60'
    }`

  const set = (key) => (ev) => {
    setForm((f) => ({ ...f, [key]: ev.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const inputId = (key) => `res-${key}`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t('reservation.title')}
          initial={reduced ? false : { opacity: 0 }}
          animate={reduced ? false : { opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-ink-950/90 backdrop-blur-sm" onClick={close} aria-hidden="true" />

          <motion.div
            ref={modalRef}
            initial={reduced ? false : { opacity: 0, y: 60, scale: 0.97 }}
            animate={reduced ? false : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[94svh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-gold-400/25 bg-ink-900 p-6 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/20 text-cream-50/70 transition-colors hover:border-gold-400/60 hover:text-gold-300 focus-gold"
              aria-label={t('reservation.close')}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {status === STATUS.success ? (
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center py-10 text-center"
              >
                <motion.div
                  initial={reduced ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-300"
                >
                  <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
                </motion.div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-cream-50 sm:text-3xl">
                  {t('reservation.successTitle')}
                </h3>
                <p className="mt-3 text-cream-50/65">{t('reservation.successText')}</p>
                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                  <Button variant="outline" size="sm" onClick={() => { setStatus(STATUS.idle); setForm(initialForm) }}>
                    {t('reservation.newBooking')}
                  </Button>
                  <a href="tel:+998907280002" className="text-sm font-semibold text-gold-300 hover:text-gold-200 focus-gold">
                    +998 90 728 00 02
                  </a>
                </div>
              </motion.div>
            ) : (
              <>
                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
                  {t('reservation.kicker')}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-cream-50 sm:text-3xl">
                  {t('reservation.title')}
                </h3>
                <p className="mt-1 text-sm text-cream-50/55">{t('reservation.subtitle')}</p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor={inputId('name')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cream-50/60">
                      {t('reservation.name')}
                    </label>
                    <input
                      id={inputId('name')}
                      type="text"
                      value={form.name}
                      onChange={set('name')}
                      placeholder={t('reservation.namePh')}
                      className={fieldClass(errors.name)}
                      autoComplete="name"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={inputId('phone')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cream-50/60">
                      {t('reservation.phone')}
                    </label>
                    <input
                      id={inputId('phone')}
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder={t('reservation.phonePh')}
                      className={fieldClass(errors.phone)}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor={inputId('date')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cream-50/60">
                      {t('reservation.date')}
                    </label>
                    <input
                      id={inputId('date')}
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={set('date')}
                      className={`${fieldClass(errors.date)} [color-scheme:dark]`}
                    />
                    {errors.date && <p className="mt-1 text-xs text-red-400">{errors.date}</p>}
                  </div>

                  <div>
                    <label htmlFor={inputId('time')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cream-50/60">
                      {t('reservation.time')}
                    </label>
                    <input
                      id={inputId('time')}
                      type="time"
                      value={form.time}
                      onChange={set('time')}
                      className={`${fieldClass(errors.time)} [color-scheme:dark]`}
                    />
                    {errors.time && <p className="mt-1 text-xs text-red-400">{errors.time}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={inputId('guests')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cream-50/60">
                      {t('reservation.guests')}
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400/70" aria-hidden="true" />
                      <select
                        id={inputId('guests')}
                        value={form.guests}
                        onChange={set('guests')}
                        className={`${fieldClass(false)} appearance-none pl-11 [&>option]:bg-ink-900`}
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? t('reservation.guest1').replace('1 ', '') : t('reservation.cguests')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={inputId('comment')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cream-50/60">
                      {t('reservation.comment')}
                    </label>
                    <textarea
                      id={inputId('comment')}
                      rows={2}
                      value={form.comment}
                      onChange={set('comment')}
                      placeholder={t('reservation.commentPh')}
                      className={`${fieldClass(false)} resize-none`}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Button type="submit" size="lg" className="w-full animate-glow" disabled={status === STATUS.submitting}>
                      {status === STATUS.submitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                          {t('reservation.submit')}...
                        </>
                      ) : (
                        <>
                          <CalendarDays className="h-5 w-5" aria-hidden="true" />
                          {t('reservation.submit')}
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}