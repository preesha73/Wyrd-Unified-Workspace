
import { useId } from 'react';

export default function Input({
  label,
  icon: Icon,
  error,
  id,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`input-field ${className}`}>
      {label && (
        <label htmlFor={inputId}>{label}</label>
      )}

      <div className={`input-wrapper ${error ? 'input-error' : ''}`}>
        {Icon && <Icon size={17} aria-hidden="true" />}

        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
      </div>

      {error && (
        <span id={`${inputId}-error`} className="input-error-text">
          {error}
        </span>
      )}
    </div>
  );
}
