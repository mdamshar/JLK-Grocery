export default function Input({
  label,
  error,
  touched,
  type = 'text',
  className = '',
  required = false,
  ...props
}) {
  const hasError = error && touched

  return (
    <div className="input-group">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <input
        type={type}
        className={`input-field ${hasError ? 'input-error' : ''} ${className}`}
        {...props}
      />
      {hasError && <span className="error-message">{error}</span>}

      <style>{`
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          width: 100%;
        }

        .input-label {
          font-weight: 500;
          color: #374151;
          font-size: 0.95rem;
        }

        .required {
          color: #EF4444;
        }

        .input-field {
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .input-field:focus {
          outline: none;
          border-color: #1FAE4B;
          box-shadow: 0 0 0 3px rgba(31, 174, 75, 0.1);
        }

        .input-field.input-error {
          border-color: #EF4444;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .error-message {
          color: #EF4444;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  )
}
