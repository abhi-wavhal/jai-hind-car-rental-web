import React, { useId } from 'react';
import styles from './Toggle.module.css';

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  leftIcon,
  rightIcon,
  disabled = false,
  'aria-label': ariaLabel,
  className = '',
}) => {
  const generatedId = useId();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!disabled) {
        onChange(!checked);
      }
    }
  };

  return (
    <div className={`${styles.wrapper} ${disabled ? styles.disabled : ''} ${className}`}>
      {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
      <button
        type="button"
        role="switch"
        id={generatedId}
        aria-checked={checked}
        aria-label={ariaLabel || label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        onKeyDown={handleKeyDown}
        className={`${styles.toggle} ${checked ? styles.checked : ''}`}
      >
        <span className={styles.thumb} />
      </button>
      {rightIcon && <span className={styles.icon}>{rightIcon}</span>}
      {label && (
        <label htmlFor={generatedId} className={styles.label}>
          {label}
        </label>
      )}
    </div>
  );
};

