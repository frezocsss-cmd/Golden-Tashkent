import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Accessible modal controller.
 * - locks body scroll while open
 * - closes on ESC
 * - focuses the first focusable element on open, restores focus on close
 */
export function useModal(initial = false) {
  const [isOpen, setIsOpen] = useState(initial)
  const triggerRef = useRef(null)
  const modalRef = useRef(null)

  const open = useCallback(() => {
    triggerRef.current = document.activeElement
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  const toggle = useCallback(() => setIsOpen((s) => !s), [])

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setIsOpen(false)
      }
    }

    const focusables = () =>
      modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )

    const timer = setTimeout(() => {
      const first = focusables()?.[0]
      first?.focus()
    }, 80)

    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus?.()
    }
  }, [isOpen])

  return { isOpen, open, close, toggle, modalRef }
}