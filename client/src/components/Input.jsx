import './Input.css';

const Input = ({
  label,
  error,
  helperText,
  required = false,
  fullWidth = false,
  type = 'text',
  className = '',
  children,
  ...props
}) => {
  const inputId = props.id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const classes = `input-wrapper ${fullWidth ? 'input-full' : ''} ${className}`.trim();

  const inputClasses = `input ${error ? 'input-error' : ''}`;

  const renderInput = () => {
    if (type === 'select') {
      return (
        <select
          id={inputId}
          className={inputClasses}
          {...props}
        >
          {children}
        </select>
      );
    }

    if (type === 'textarea') {
      return (
        <textarea
          id={inputId}
          className={inputClasses}
          {...props}
        />
      );
    }

    return (
      <input
        id={inputId}
        type={type}
        className={inputClasses}
        {...props}
      />
    );
  };

  return (
    <div className={classes}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      {renderInput()}
      {error && <span className="input-error-message">{error}</span>}
      {helperText && !error && <span className="input-helper">{helperText}</span>}
    </div>
  );
};

export default Input;
