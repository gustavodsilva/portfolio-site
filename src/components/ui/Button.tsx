import type { AnchorHTMLAttributes } from 'react'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'invert'
}

export default function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98]'

  const variantStyles = {
    primary:
      'bg-ink text-paper hover:bg-accent shadow-[0_4px_14px_-4px_rgba(21,23,28,0.35)] hover:shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)]',
    secondary: 'bg-transparent text-ink border border-line hover:border-ink',
    invert: 'bg-paper text-ink hover:bg-accent hover:text-paper',
  }

  const styles = variantStyles[variant]

  return (
    <a className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </a>
  )
}
