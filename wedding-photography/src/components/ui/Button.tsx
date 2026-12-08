import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'solid' | 'outline' | 'light' | 'ghost-light' | 'text'

const base =
  'group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap label transition-colors duration-500 ease-[var(--ease-cine)] disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-ivory px-7 py-4 hover:bg-umber',
  outline: 'border border-charcoal/30 text-charcoal px-7 py-4 hover:border-charcoal hover:bg-charcoal hover:text-ivory',
  light: 'bg-ivory text-ink px-7 py-4 hover:bg-champagne',
  'ghost-light': 'border border-ivory/50 text-ivory px-7 py-4 backdrop-blur-[2px] hover:bg-ivory hover:text-ink hover:border-ivory',
  text: 'text-charcoal py-2 px-0',
}

interface CommonProps {
  children: ReactNode
  variant?: Variant
  className?: string
  arrow?: boolean
}

function Inner({ children, arrow, variant }: { children: ReactNode; arrow?: boolean; variant: Variant }) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative inline-block transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-x-1.5"
        >
          →
        </span>
      )}
      {variant === 'text' && (
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-x-0"
        />
      )}
    </>
  )
}

const tap = { scale: 0.98 }

export function ButtonLink({
  to,
  children,
  variant = 'solid',
  className = '',
  arrow,
  external,
  ...rest
}: CommonProps & { to: string; external?: boolean; 'aria-label'?: string }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (external || /^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <motion.a
        whileTap={tap}
        href={to}
        className={cls}
        target={to.startsWith('http') ? '_blank' : undefined}
        rel={to.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        <Inner arrow={arrow} variant={variant}>
          {children}
        </Inner>
      </motion.a>
    )
  }
  return (
    <motion.div whileTap={tap} className="inline-flex">
      <Link to={to} className={cls} {...rest}>
        <Inner arrow={arrow} variant={variant}>
          {children}
        </Inner>
      </Link>
    </motion.div>
  )
}

export function Button({
  children,
  variant = 'solid',
  className = '',
  arrow,
  type = 'button',
  onClick,
  disabled,
}: CommonProps & { type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean }) {
  return (
    <motion.button
      whileTap={disabled ? undefined : tap}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <Inner arrow={arrow} variant={variant}>
        {children}
      </Inner>
    </motion.button>
  )
}
