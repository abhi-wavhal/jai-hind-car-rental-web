import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Select } from './Select';

const sampleOptions = [
  { value: 'pune_airport', label: 'Pune Airport Terminal 2' },
  { value: 'warje', label: 'Warje Central Hub' },
  { value: 'hinjewadi', label: 'Hinjewadi Tech Park' },
];

describe('Select Component', () => {
  it('renders select with label and options', () => {
    render(<Select label="Pickup Hub" options={sampleOptions} />);
    expect(screen.getByLabelText(/pickup hub/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /pune airport terminal 2/i })).toBeInTheDocument();
  });

  it('handles selection change', () => {
    const handleChange = vi.fn();
    render(<Select label="Pickup Hub" options={sampleOptions} onChange={handleChange} />);
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'warje' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('displays error state and alert message', () => {
    render(<Select label="Pickup Hub" options={sampleOptions} error="Hub selection is required" />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(/hub selection is required/i);
  });
});

