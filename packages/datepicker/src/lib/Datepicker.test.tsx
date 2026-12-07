import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@availity/theme-provider';
import dayjs from 'dayjs';
import { Datepicker } from './Datepicker';
import { parsePastedDate, validateDate } from './dateUtils';

describe('Datepicker', () => {
  test('should render successfully', () => {
    const { getAllByText } = render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Test' }} onChange={vi.fn()} value={null} />
      </ThemeProvider>
    );
    expect(getAllByText('Test')).toBeTruthy();
  });

  test('should render with helper text', () => {
    render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Date', helperText: 'Pick a date' }} onChange={vi.fn()} value={null} />
      </ThemeProvider>
    );
    expect(screen.getByText('Pick a date')).toBeTruthy();
  });

  test('should render with pre-populated date', () => {
    const { container } = render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Date' }} onChange={vi.fn()} value={dayjs('2026-01-15')} />
      </ThemeProvider>
    );
    expect(container).toBeTruthy();
  });

  test('should render in disabled state', () => {
    const { container } = render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Date' }} onChange={vi.fn()} value={null} disabled />
      </ThemeProvider>
    );
    expect(container).toBeTruthy();
  });
});

// ─── Paste Handling ──────────────────────────────────────────────────────────

describe('Datepicker — parsePastedDate', () => {
  test('should parse MM/DD/YYYY format', () => {
    const result = parsePastedDate('01/15/2026');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/15/2026');
  });

  test('should parse M/D/YY format and normalize', () => {
    const result = parsePastedDate('1/5/26');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/05/2026');
  });

  test('should parse YYYY-MM-DD (ISO) format', () => {
    const result = parsePastedDate('2026-01-15');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/15/2026');
  });

  test('should reject invalid date string', () => {
    const result = parsePastedDate('not-a-date');
    expect(result.valid).toBe(false);
    expect((result as { valid: false; error: string }).error).toContain('Unable to interpret');
  });

  test('should reject Feb 30', () => {
    const result = parsePastedDate('02/30/2026');
    expect(result.valid).toBe(false);
  });

  test('should reject year 0000', () => {
    const result = parsePastedDate('01/01/0000');
    expect(result.valid).toBe(false);
    expect((result as { valid: false; error: string }).error).toContain('Invalid year');
  });

  test('should reject empty string', () => {
    const result = parsePastedDate('');
    expect(result.valid).toBe(false);
  });
});

// ─── Date Validation ─────────────────────────────────────────────────────────

describe('Datepicker — validateDate', () => {
  test('should return null for valid date', () => {
    expect(validateDate(dayjs('2026-06-15'))).toBeNull();
  });

  test('should return null for null date', () => {
    expect(validateDate(null)).toBeNull();
  });

  test('should reject year 0', () => {
    const date = dayjs().year(0);
    expect(validateDate(date)).toContain('Invalid year');
  });

  test('should reject future date when disableFuture is true', () => {
    const futureDate = dayjs().add(1, 'year');
    expect(validateDate(futureDate, { disableFuture: true })).toContain('future');
  });

  test('should reject past date when disablePast is true', () => {
    const pastDate = dayjs().subtract(1, 'year');
    expect(validateDate(pastDate, { disablePast: true })).toContain('past');
  });

  test('should reject date before minDate', () => {
    const minDate = dayjs('2026-06-01');
    expect(validateDate(dayjs('2026-05-31'), { minDate })).toContain('on or after');
  });

  test('should reject date after maxDate', () => {
    const maxDate = dayjs('2026-12-31');
    expect(validateDate(dayjs('2027-01-01'), { maxDate })).toContain('on or before');
  });
});

// ─── Paste Integration ───────────────────────────────────────────────────────

describe('Datepicker — paste integration', () => {
  test('should call onChange with parsed date on valid paste', () => {
    const onChange = vi.fn();
    const { container } = render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Date' }} onChange={onChange} value={null} />
      </ThemeProvider>
    );

    // The wrapper div catches paste events
    const wrapper = container.firstElementChild;
    if (wrapper) {
      fireEvent.paste(wrapper, {
        clipboardData: { getData: () => '06/15/2026' },
      });
    }

    expect(onChange).toHaveBeenCalledTimes(1);
    const calledDate = onChange.mock.calls[0][0];
    expect(calledDate.format('MM/DD/YYYY')).toBe('06/15/2026');
  });

  test('should show error on invalid paste', () => {
    const onChange = vi.fn();
    const { container } = render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Date' }} onChange={onChange} value={null} />
      </ThemeProvider>
    );

    const wrapper = container.firstElementChild;
    if (wrapper) {
      fireEvent.paste(wrapper, {
        clipboardData: { getData: () => 'invalid-date' },
      });
    }

    // onChange should NOT be called for invalid paste
    expect(onChange).not.toHaveBeenCalled();
    // Error message should be displayed
    expect(screen.getByText('Unable to interpret the pasted date. Use MM/DD/YYYY format.')).toBeTruthy();
  });

  test('should show error on paste with year 0000', () => {
    const onChange = vi.fn();
    const { container } = render(
      <ThemeProvider>
        <Datepicker FieldProps={{ label: 'Date' }} onChange={onChange} value={null} />
      </ThemeProvider>
    );

    const wrapper = container.firstElementChild;
    if (wrapper) {
      fireEvent.paste(wrapper, {
        clipboardData: { getData: () => '01/01/0000' },
      });
    }

    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByText('Invalid year. Year must be greater than 0.')).toBeTruthy();
  });
});
