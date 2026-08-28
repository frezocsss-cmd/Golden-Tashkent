import { motion, useReducedMotion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm font-semibold tracking-wide transition-shadow duration-300 focus-gold select-none'

const variants = {
  solid: 'bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 text-ink-950 hover:shadow-gold',
  outline:
    'border border-gold-400/50 text-gold-300 hover:border-gold-300 hover:bg-gold-400/10 shadow-[0_0_16px_-8px_rgba(212,175,55,0.35)]',
  ghost: 'text-cream-50/90 hover:text-gold-300',
}

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3 text-base',
  lg: 'px-8 py-4 text-base sm:text-lg',
}

export default function Button({ variant = 'solid', size = 'md', className = '', children, ...props }) {
  const reduced = useReducedMotion()
  return (
    <motion.button
      whileHover={reduced ? undefined : { y: -2, scale: 1.02 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}