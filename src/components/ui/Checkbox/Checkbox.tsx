import React, { useId } from 'react';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode;
  description?: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  description,
  error,
  id,
  disabled,
  className = '',
  ...props
}) => {
  const generatedId = useId();
  const checkboxId = id || generatedId;

  return (
    <div className={`${styles.wrapper} ${disabled ? styles.disabled : ''} ${className}`}>
      <label htmlFor={checkboxId} className={styles.labelContainer}>
        <div className={styles.checkboxControl}>
          <input
            type="checkbox"
            id={checkboxId}
            disabled={disabled}
            className={styles.hiddenInput}
            aria-invalid={Boolean(error)}
            {...props}
          />
          <div className={`${styles.customCheckbox} ${error ? styles.hasError : ''}`}>
            <svg
              className={styles.checkIcon}
              width="12"
              height="10"
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 5L4.5 8.5L11 1.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <div className={styles.textContainer}>
          <span className={styles.labelText}>{label}</span>
          {description && <span className={styles.description}>{description}</span>}
          {error && <span className={styles.errorText} role="alert">{error}</span>}
        </div>
      </label>
    </div>
  );
};

