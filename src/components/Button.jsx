import { FaWhatsapp } from 'react-icons/fa'

const Button = ({
  variant = 'primary',
  children,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}) => {
  const classes = `btn btn--${variant}${className ? ` ${className}` : ''}`

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('https') || href.startsWith('/')
    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? '_blank' : undefined}
        rel="noopener noreferrer"
      >
        {variant === 'whatsapp' && <FaWhatsapp size={16} />}
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {variant === 'whatsapp' && <FaWhatsapp size={16} />}
      {children}
    </button>
  )
}

export default Button
