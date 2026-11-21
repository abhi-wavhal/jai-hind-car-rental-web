import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './Input';

describe('Input Component', () => {
  it('renders input with label and placeholder', () => {
    render(<Input label="Full Name" placeholder="Enter your full name" />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your full name/i)).toBeInTheDocument();
  });

  it('handles value changes', () => {
    const handleChange = vi.fn();
    render(<Input label="Phone" onChange={handleChange} />);
    const input = screen.getByLabelText(/phone/i);
    fireEvent.change(input, { target: { value: '9876543210' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('displays error message and sets aria-invalid', () => {
    render(<Input label="Email" error="Please enter a valid email" />);
    const input = screen.getByLabelText(/email/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(/please enter a valid email/i);
  });

  it('disables input when disabled prop is set', () => {
    render(<Input label="Address" disabled />);
    expect(screen.getByLabelText(/address/i)).toBeDisabled();
  });
});

