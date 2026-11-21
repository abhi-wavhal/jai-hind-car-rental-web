import React from 'react';
import styles from './Divider.module.css';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'subtle' | 'gold' | 'vertical';
  label?: string;
}

export const Divider: React.FC<DividerProps> = ({
  variant = 'subtle',
  label,
  className = '',
  ...props
}) => {
  if (variant === 'vertical') {
    return <div className={`${styles.vertical} ${className}`} role="separator" aria-orientation="vertical" {...props} />;
  }

  if (label) {
    return (
      <div className={`${styles.withLabel} ${styles[variant]} ${className}`} role="separator" {...props}>
        <div className={styles.line} />
        <span className={styles.labelText}>{label}</span>
        <div className={styles.line} />
      </div>
    );
  }

  return (
    <div
      className={`${styles.horizontal} ${styles[variant]} ${className}`}
      role="separator"
      aria-orientation="horizontal"
      {...props}
    />
  );
};

