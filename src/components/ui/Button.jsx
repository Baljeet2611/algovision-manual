export default function Button(
    {
        children,
        onClick,
        variant = 'primary',
        className='',
    }
)
{
    const variants ={
    primary: 'bg-primary text-background hover:bg-primary/90',
    secondary: 'bg-secondary text-background hover:bg-secondary/90',
    ghost: 'bg-transparent text-text-primary hover:bg-elevated',
  }

  return(
    <button type="button" onClick={onClick} className="min-h-touch px-md py-sm rounded dont-semibold transition-colors duration-150  ${variants[variant]} ${className}'">
        {children}
    </button>
  )
}