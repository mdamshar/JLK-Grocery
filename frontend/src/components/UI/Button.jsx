export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  loading = false,
  className = '',
  ...props 
}) {
  const baseStyles = `
    font-weight: 600;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  `

  const variants = {
    primary: 'background: #1FAE4B; color: white;',
    secondary: 'background: #e5e7eb; color: #374151;',
    danger: 'background: #EF4444; color: white;',
    outline: 'background: transparent; color: #1FAE4B; border: 2px solid #1FAE4B;',
  }

  const sizes = {
    sm: 'padding: 0.5rem 1rem; font-size: 0.875rem;',
    md: 'padding: 0.75rem 1.5rem; font-size: 1rem;',
    lg: 'padding: 1rem 2rem; font-size: 1.125rem;',
  }

  const hoverStates = {
    primary: 'hover: { background: #15803d; }',
    secondary: 'hover: { background: #d1d5db; }',
    danger: 'hover: { background: #dc2626; }',
    outline: 'hover: { background: #f0fdf4; }',
  }

  return (
    <button
      style={{
        ...Object.fromEntries(
          baseStyles
            .split(';')
            .filter(s => s.trim())
            .map(s => {
              const [key, val] = s.split(':')
              return [key.trim(), val.trim()]
            })
        ),
        ...Object.fromEntries(
          (variants[variant] || variants.primary)
            .split(';')
            .filter(s => s.trim())
            .map(s => {
              const [key, val] = s.split(':')
              return [key.trim(), val.trim()]
            })
        ),
        ...Object.fromEntries(
          (sizes[size] || sizes.md)
            .split(';')
            .filter(s => s.trim())
            .map(s => {
              const [key, val] = s.split(':')
              return [key.trim(), val.trim()]
            })
        ),
        opacity: disabled ? 0.5 : 1,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
      }}
      disabled={disabled || loading}
      className={className}
      {...props}
    >
      {loading && <span>⏳</span>}
      {children}
    </button>
  )
}
