export default function Select({
  label,
  options = [],
  error,
  touched,
  className = '',
  required = false,
  ...props
}) {
  const hasError = error && touched

  return (
    <div className="select-group">
      {label && (
        <label className="select-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <select
        className={`select-field ${hasError ? 'select-error' : ''} ${className}`}
        {...props}
      >
        <option value="">Select {label?.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option.value || option} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>
      {hasError && <span className="error-message">{error}</span>}

      <style>{`
        .select-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          width: 100%;
        }

        .select-label {
          font-weight: 500;
          color: #374151;
          font-size: 0.95rem;
        }

        .required {
          color: #EF4444;
        }

        .select-field {
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          background: white;
        }

        .select-field:focus {
          outline: none;
          border-color: #1FAE4B;
          box-shadow: 0 0 0 3px rgba(31, 174, 75, 0.1);
        }

        .select-field.select-error {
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
