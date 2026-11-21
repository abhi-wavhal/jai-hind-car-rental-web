import React from 'react';
import styles from './GlassPanel.module.css';

export type GlassLevel = 1 | 2 | 3;

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  level?: GlassLevel;
  interactive?: boolean;
  as?: 'div' | 'section' | 'article' | 'aside';
  children?: React.ReactNode;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  level = 2,
  interactive = false,
  as: Component = 'div',
  children,
  className = '',
  ...props
}) => {
  const classNames = [
    styles.panel,
    styles[`level${level}`],
    interactive ? styles.interactive : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classNames} {...props}>
      {children}
    </Component>
  );
};

