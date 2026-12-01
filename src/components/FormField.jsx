import './FormField.css';

/**
 * Label + control + error/hint wrapper. The control passed as children should use
 * the same `id`, and `aria-describedby` = `${id}-error` (when invalid) or `${id}-hint`.
 */
export default function FormField({ id, label, required = false, error, hint, className = '', children }) {
  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="field__hint">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
