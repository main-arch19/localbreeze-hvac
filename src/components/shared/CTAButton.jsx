import clsx from 'clsx'

export function CTAButton({ children, href = '#contact', variant = 'primary', className, onClick }) {
  const base = 'inline-flex items-center gap-2 font-display font-bold rounded-full px-6 py-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variants = {
    primary:   'bg-orange text-white hover:bg-orange-dark shadow-orange hover:shadow-orange-lg hover:-translate-y-0.5 focus:ring-orange',
    secondary: 'bg-white text-navy border-2 border-navy hover:bg-navy hover:text-white focus:ring-navy',
    ghost:     'text-white border-2 border-white/40 hover:border-white hover:bg-white/10 focus:ring-white',
    sm:        'bg-orange text-white hover:bg-orange-dark shadow-orange text-sm px-4 py-2',
  }

  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      onClick={onClick}
      className={clsx(base, variants[variant] || variants.primary, className)}
    >
      {children}
    </Tag>
  )
}
