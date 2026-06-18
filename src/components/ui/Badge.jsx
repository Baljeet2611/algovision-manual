export default function Badge({
  children,
  variant = 'secondary',
  className = '',
}) {
  const variants = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-secondary/10 text-secondary border-secondary/20',
    tertiary: 'bg-tertiary/10 text-tertiary border-tertiary/20',
    success: 'bg-success/10 text-success border-success/20',
    error: 'bg-error/10 text-error border-error/20',
  }

  return (
    <span
      className={[
        'inline-flex items-center gap-xs',
        'px-sm py-xs rounded-full border',
        'text-label-caps uppercase tracking-widest',
        variants[variant] ?? variants.secondary,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}