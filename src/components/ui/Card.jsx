export default function Card({
  children,
  className = '',
  hoverable = false,
  ...props
}) {
  return (
    <div
      {...props}
      className={[
        'rounded-lg',
        'border border-border',
        'bg-card',
        hoverable
          ? 'hover:bg-elevated transition-colors duration-150'
          : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}