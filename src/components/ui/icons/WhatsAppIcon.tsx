import React from 'react';

export interface WhatsAppIconProps {
  size?: number;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}

/**
 * Authentic WhatsApp Vector Icon
 * Clean 24x24 viewBox vector designed to render crisply at 18-20px
 * without any enclosing dark circles or heavy frames.
 */
export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({
  size = 18,
  className = '',
  'aria-hidden': ariaHidden = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaHidden}
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
      data-testid="whatsapp-icon-svg"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.3-.778.978-.954 1.179-.175.2-.351.226-.652.075-1.758-.878-2.909-1.57-4.068-3.56-.307-.528.307-.49.88-1.636.1-.2.05-.376-.025-.526-.075-.15-.678-1.636-.929-2.24-.244-.588-.493-.508-.678-.517-.175-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.512c0 1.482 1.079 2.912 1.23 3.113.15.2 2.124 3.243 5.145 4.548 2.05.885 2.858.966 3.882.814.622-.093 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.076-.126-.277-.201-.578-.352zM12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.94.55 3.75 1.51 5.28L2 22l4.84-1.49c1.47.88 3.19 1.39 5.2 1.39 5.53 0 10.02-4.49 10.02-10.02C22.06 6.49 17.57 2 12.04 2z" />
    </svg>
  );
};

