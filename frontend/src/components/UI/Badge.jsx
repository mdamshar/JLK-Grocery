export default function Badge({ 
  children, 
  variant = 'primary',
  className = '' 
}) {
  const variants = {
    primary: 'background: #DCF8EC; color: #1FAE4B;',
    secondary: 'background: #E0F2FE; color: #0284C7;',
    danger: 'background: #FEE2E2; color: #DC2626;',
    warning: 'background: #FEF3C7; color: #D97706;',
    success: 'background: #DCFCE7; color: #16A34A;',
  }

  return (
    <span
      className={`badge ${className}`}
      style={{
        display: 'inline-block',
        padding: '0.375rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.85rem',
        fontWeight: 600,
        ...Object.fromEntries(
          (variants[variant] || variants.primary)
            .split(';')
            .filter(s => s.trim())
            .map(s => {
              const [key, val] = s.split(':')
              return [key.trim(), val.trim()]
            })
        ),
      }}
    >
      {children}
    </span>
  )
}
