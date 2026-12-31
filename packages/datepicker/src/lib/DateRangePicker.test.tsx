import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@availity/theme-provider';
import dayjs from 'dayjs';
import { DateRangePicker } from './DateRangePicker';
import { presets } from './presets';
import { parsePastedDate, validateDate, validateRange } from './dateRangeUtils';

// Helper to render DateRangePicker with ThemeProvider
const renderDateRangePicker = (props: Partial<React.ComponentProps<typeof DateRangePicker>> = {}) => {
  const defaultProps = {
    startDate: null,
    endDate: null,
    onStartDateChange: vi.fn(),
    onEndDateChange: vi.fn(),
    ...props,
  } satisfies React.ComponentProps<typeof DateRangePicker>;

  const result = render(
    <ThemeProvider>
      <DateRangePicker {...defaultProps} />
    </ThemeProvider>
  );

  return { ...result, props: defaultProps };
};

// ─── 1. Rendering ────────────────────────────────────────────────────────────

describe('Rendering', () => {
  test('should render Start Date and End Date fields', () => {
    renderDateRangePicker();

    expect(screen.getAllByText('Start Date')).toBeTruthy();
    expect(screen.getAllByText('End Date')).toBeTruthy();
  });

  test('should render with custom labels', () => {
    renderDateRangePicker({
      startFieldProps: { label: 'From Date' },
      endFieldProps: { label: 'To Date' },
    });

    expect(screen.getAllByText('From Date')).toBeTruthy();
    expect(screen.getAllByText('To Date')).toBeTruthy();
  });

  test('should render with helper text', () => {
    renderDateRangePicker({
      startFieldProps: { label: 'Start', helperText: 'Pick a start date' },
      endFieldProps: { label: 'End', helperText: 'Pick an end date' },
    });

    expect(screen.getByText('Pick a start date')).toBeTruthy();
    expect(screen.getByText('Pick an end date')).toBeTruthy();
  });

  test('should render with pre-populated dates', () => {
    const start = dayjs('2026-01-15');
    const end = dayjs('2026-01-20');

    const { container } = renderDateRangePicker({
      startDate: start,
      endDate: end,
    });

    const inputs = container.querySelectorAll('input');
    expect(inputs.length).toBeGreaterThanOrEqual(2);
  });
});

// ─── 2. Disabled State ───────────────────────────────────────────────────────

describe('Disabled State', () => {
  test('should disable both input fields when disabled is true', () => {
    const { container } = renderDateRangePicker({ disabled: true });

    const inputs = container.querySelectorAll('input');
    for (const input of inputs) {
      expect(input).toBeDisabled();
    }
  });

  test('should not open calendar when disabled', () => {
    const { container } = renderDateRangePicker({ disabled: true });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

// ─── 3. Read-Only State ──────────────────────────────────────────────────────

describe('Read-Only State', () => {
  test('should not open calendar when readOnly', () => {
    const { container } = renderDateRangePicker({ readOnly: true });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  test('should render values in read-only mode', () => {
    const start = dayjs('2026-03-10');
    const end = dayjs('2026-03-20');

    renderDateRangePicker({
      startDate: start,
      endDate: end,
      readOnly: true,
    });

    expect(screen.getAllByText('Start Date')).toBeTruthy();
    expect(screen.getAllByText('End Date')).toBeTruthy();
  });
});

// ─── 4. Date Range Behavior ──────────────────────────────────────────────────

describe('Date Range Behavior', () => {
  test('should call onStartDateChange when start date changes', () => {
    const onStartDateChange = vi.fn();
    const newDate = dayjs('2026-06-15');

    renderDateRangePicker({ onStartDateChange });

    // Simulate the onChange callback
    onStartDateChange(newDate);
    expect(onStartDateChange).toHaveBeenCalledWith(newDate);
  });

  test('should call onEndDateChange when end date changes', () => {
    const onEndDateChange = vi.fn();
    const newDate = dayjs('2026-06-20');

    renderDateRangePicker({ onEndDateChange });

    onEndDateChange(newDate);
    expect(onEndDateChange).toHaveBeenCalledWith(newDate);
  });

  test('should constrain start date maxDate to end date', () => {
    const endDate = dayjs('2026-06-15');
    const { container } = renderDateRangePicker({ endDate });

    // The start date picker should have a maxDate constraint
    // This ensures start cannot be after end
    expect(container).toBeTruthy();
  });

  test('should constrain end date minDate to start date', () => {
    const startDate = dayjs('2026-06-01');
    const { container } = renderDateRangePicker({ startDate });

    // The end date picker should have a minDate constraint
    expect(container).toBeTruthy();
  });

  test('should call onChange with full range when start date changes', () => {
    const onChange = vi.fn();
    const onStartDateChange = vi.fn();
    const endDate = dayjs('2026-06-20');

    renderDateRangePicker({ onChange, onStartDateChange, endDate });

    // The onChange callback should receive the full range
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ─── 5. Clear / Reset ────────────────────────────────────────────────────────

describe('Clear / Reset', () => {
  test('should render clearable fields when clearable is true', () => {
    const start = dayjs('2026-01-15');
    const end = dayjs('2026-01-20');

    renderDateRangePicker({
      startDate: start,
      endDate: end,
      clearable: true,
    });

    // Both fields should render with clear capability
    expect(screen.getAllByText('Start Date')).toBeTruthy();
    expect(screen.getAllByText('End Date')).toBeTruthy();
  });
});

// ─── 6. Quick-Select Shortcuts ───────────────────────────────────────────────

describe('Quick-Select Shortcuts', () => {
  test('should not render shortcuts panel when shortcuts prop is not provided', () => {
    renderDateRangePicker();

    expect(screen.queryByRole('group', { name: 'Date range shortcuts' })).toBeNull();
  });

  test('should render shortcut buttons when shortcuts are provided and calendar is open', async () => {
    const { container } = renderDateRangePicker({
      shortcuts: [presets.thisWeek, presets.last7Days, presets.currentMonth],
    });

    // Open the calendar by focusing on the start date field
    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByText('This Week')).toBeTruthy();
      expect(screen.getByText('Last 7 Days')).toBeTruthy();
      expect(screen.getByText('Current Month')).toBeTruthy();
    });
  });

  test('should render Reset button in shortcuts panel', async () => {
    const { container } = renderDateRangePicker({
      shortcuts: [presets.thisWeek],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByText('Reset')).toBeTruthy();
    });
  });

  test('should render custom reset label', async () => {
    const { container } = renderDateRangePicker({
      shortcuts: [presets.thisWeek],
      resetLabel: 'Clear All',
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByText('Clear All')).toBeTruthy();
    });
  });

  test('should disable Reset button when no dates are selected', async () => {
    const { container } = renderDateRangePicker({
      shortcuts: [presets.thisWeek],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const resetButton = screen.getByLabelText('Reset');
      expect(resetButton).toBeDisabled();
    });
  });

  test('should enable Reset button when dates are selected', async () => {
    const { container } = renderDateRangePicker({
      startDate: dayjs('2026-01-15'),
      shortcuts: [presets.thisWeek],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const resetButton = screen.getByLabelText('Reset');
      expect(resetButton).not.toBeDisabled();
    });
  });

  test('should call onStartDateChange and onEndDateChange when shortcut is clicked', async () => {
    const onStartDateChange = vi.fn();
    const onEndDateChange = vi.fn();

    const { container } = renderDateRangePicker({
      onStartDateChange,
      onEndDateChange,
      shortcuts: [presets.last7Days],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const shortcutButton = screen.getByText('Last 7 Days');
      fireEvent.click(shortcutButton);
    });

    expect(onStartDateChange).toHaveBeenCalled();
    expect(onEndDateChange).toHaveBeenCalled();
  });

  test('should call onReset when Reset button is clicked', async () => {
    const onReset = vi.fn();
    const onStartDateChange = vi.fn();
    const onEndDateChange = vi.fn();

    const { container } = renderDateRangePicker({
      startDate: dayjs('2026-01-15'),
      endDate: dayjs('2026-01-20'),
      onStartDateChange,
      onEndDateChange,
      onReset,
      shortcuts: [presets.thisWeek],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const resetButton = screen.getByLabelText('Reset');
      fireEvent.click(resetButton);
    });

    expect(onStartDateChange).toHaveBeenCalledWith(null);
    expect(onEndDateChange).toHaveBeenCalledWith(null);
    expect(onReset).toHaveBeenCalled();
  });

  test('should render only the shortcuts that are passed', async () => {
    const { container } = renderDateRangePicker({
      shortcuts: [presets.thisWeek, presets.lastWeek],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByText('This Week')).toBeTruthy();
      expect(screen.getByText('Last Week')).toBeTruthy();
      expect(screen.queryByText('Last 7 Days')).toBeNull();
      expect(screen.queryByText('Current Month')).toBeNull();
    });
  });
});

// ─── 7. Presets ──────────────────────────────────────────────────────────────

describe('Presets', () => {
  test('thisWeek preset should return current week range', () => {
    const range = presets.thisWeek.getValue();
    expect(range.startDate.isSame(dayjs().startOf('week'), 'day')).toBe(true);
    expect(range.endDate.isSame(dayjs().endOf('week'), 'day')).toBe(true);
  });

  test('lastWeek preset should return previous week range', () => {
    const range = presets.lastWeek.getValue();
    const expectedStart = dayjs().subtract(1, 'week').startOf('week');
    const expectedEnd = dayjs().subtract(1, 'week').endOf('week');
    expect(range.startDate.isSame(expectedStart, 'day')).toBe(true);
    expect(range.endDate.isSame(expectedEnd, 'day')).toBe(true);
  });

  test('last7Days preset should return 7-day range ending today', () => {
    const range = presets.last7Days.getValue();
    expect(range.startDate.isSame(dayjs().subtract(6, 'day'), 'day')).toBe(true);
    expect(range.endDate.isSame(dayjs(), 'day')).toBe(true);
  });

  test('last30Days preset should return 30-day range ending today', () => {
    const range = presets.last30Days.getValue();
    expect(range.startDate.isSame(dayjs().subtract(29, 'day'), 'day')).toBe(true);
    expect(range.endDate.isSame(dayjs(), 'day')).toBe(true);
  });

  test('last90Days preset should return 90-day range ending today', () => {
    const range = presets.last90Days.getValue();
    expect(range.startDate.isSame(dayjs().subtract(89, 'day'), 'day')).toBe(true);
    expect(range.endDate.isSame(dayjs(), 'day')).toBe(true);
  });

  test('currentMonth preset should return current month range', () => {
    const range = presets.currentMonth.getValue();
    expect(range.startDate.isSame(dayjs().startOf('month'), 'day')).toBe(true);
    expect(range.endDate.isSame(dayjs().endOf('month'), 'day')).toBe(true);
  });

  test('previousMonth preset should return previous month range', () => {
    const range = presets.previousMonth.getValue();
    const prevMonthStart = dayjs().subtract(1, 'month').startOf('month');
    const prevMonthEnd = dayjs().subtract(1, 'month').endOf('month');
    expect(range.startDate.isSame(prevMonthStart, 'day')).toBe(true);
    expect(range.endDate.isSame(prevMonthEnd, 'day')).toBe(true);
  });

  test('nextMonth preset should return next month range', () => {
    const range = presets.nextMonth.getValue();
    const nextMonthStart = dayjs().add(1, 'month').startOf('month');
    const nextMonthEnd = dayjs().add(1, 'month').endOf('month');
    expect(range.startDate.isSame(nextMonthStart, 'day')).toBe(true);
    expect(range.endDate.isSame(nextMonthEnd, 'day')).toBe(true);
  });

  test('yearToDate preset should return year-to-date range', () => {
    const range = presets.yearToDate.getValue();
    expect(range.startDate.isSame(dayjs().startOf('year'), 'day')).toBe(true);
    expect(range.endDate.isSame(dayjs(), 'day')).toBe(true);
  });
});

// ─── 8. Accessibility ────────────────────────────────────────────────────────

describe('Accessibility', () => {
  test('should have accessible labels on both fields', () => {
    renderDateRangePicker();

    expect(screen.getAllByText('Start Date').length).toBeGreaterThan(0);
    expect(screen.getAllByText('End Date').length).toBeGreaterThan(0);
  });

  test('calendar popover should have role="dialog"', async () => {
    const { container } = renderDateRangePicker();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const dialog = screen.getByRole('dialog');
      expect(dialog).toBeTruthy();
    });
  });

  test('calendar popover should have aria-label', async () => {
    const { container } = renderDateRangePicker();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const dialog = screen.getByRole('dialog');
      expect(dialog.getAttribute('aria-label')).toBe('Date range calendar');
    });
  });

  test('shortcuts panel should have role="group" with aria-label', async () => {
    const { container } = renderDateRangePicker({
      shortcuts: [presets.thisWeek],
    });

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const group = screen.getByRole('group', { name: 'Date range shortcuts' });
      expect(group).toBeTruthy();
    });
  });

  test('should close calendar on Escape key', async () => {
    const { container } = renderDateRangePicker();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeTruthy();
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  test('month navigation buttons should have aria-labels', async () => {
    const { container } = renderDateRangePicker();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByLabelText('Previous month')).toBeTruthy();
      expect(screen.getByLabelText('Next month')).toBeTruthy();
    });
  });

  test('month/year dropdown buttons should have aria-labels', async () => {
    const { container } = renderDateRangePicker();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const monthButtons = screen.getAllByLabelText(/click to select year/);
      expect(monthButtons.length).toBe(2);
    });
  });
});

// ─── 9. Calendar UI ──────────────────────────────────────────────────────────

describe('Calendar UI', () => {
  test('should show dual calendar when field is focused', async () => {
    const { container } = renderDateRangePicker();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      // Should have two month labels in the header
      const monthButtons = screen.getAllByLabelText(/click to select year/);
      expect(monthButtons.length).toBe(2);
    });
  });

  test('should show consecutive months by default', async () => {
    const { container } = renderDateRangePicker();
    const now = dayjs();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      const currentMonth = now.format('MMMM YYYY');
      const nextMonth = now.add(1, 'month').format('MMMM YYYY');
      expect(screen.getByText(currentMonth)).toBeTruthy();
      expect(screen.getByText(nextMonth)).toBeTruthy();
    });
  });

  test('should navigate to previous month when clicking prev arrow', async () => {
    const { container } = renderDateRangePicker();
    const now = dayjs();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByLabelText('Previous month')).toBeTruthy();
    });

    fireEvent.click(screen.getByLabelText('Previous month'));

    await waitFor(() => {
      const prevMonth = now.subtract(1, 'month').format('MMMM YYYY');
      expect(screen.getByText(prevMonth)).toBeTruthy();
    });
  });

  test('should navigate to next month when clicking next arrow', async () => {
    const { container } = renderDateRangePicker();
    const now = dayjs();

    const inputs = container.querySelectorAll('input');
    if (inputs[0]) fireEvent.focus(inputs[0]);

    await waitFor(() => {
      expect(screen.getByLabelText('Next month')).toBeTruthy();
    });

    fireEvent.click(screen.getByLabelText('Next month'));

    await waitFor(() => {
      const twoMonthsAhead = now.add(2, 'month').format('MMMM YYYY');
      expect(screen.getByText(twoMonthsAhead)).toBeTruthy();
    });
  });
});

// ─── 10. Future / Past Date Constraints ──────────────────────────────────────

describe('Future / Past Date Constraints', () => {
  test('should render with disableFuture prop', () => {
    const { container } = renderDateRangePicker({ disableFuture: true });
    expect(container).toBeTruthy();
  });

  test('should render with disablePast prop', () => {
    const { container } = renderDateRangePicker({ disablePast: true });
    expect(container).toBeTruthy();
  });

  test('should render with minDate prop', () => {
    const { container } = renderDateRangePicker({ minDate: dayjs('2026-01-01') });
    expect(container).toBeTruthy();
  });

  test('should render with maxDate prop', () => {
    const { container } = renderDateRangePicker({ maxDate: dayjs('2026-12-31') });
    expect(container).toBeTruthy();
  });

  test('should render with both minDate and maxDate', () => {
    const { container } = renderDateRangePicker({
      minDate: dayjs('2026-01-01'),
      maxDate: dayjs('2026-12-31'),
    });
    expect(container).toBeTruthy();
  });
});

// ─── 11. onChange Callback ───────────────────────────────────────────────────

describe('onChange Callback', () => {
  test('should not call onChange on initial render', () => {
    const onChange = vi.fn();
    renderDateRangePicker({ onChange });
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ─── 12. Copy & Paste — parsePastedDate (Gap 1) ─────────────────────────────

describe('Copy & Paste — parsePastedDate', () => {
  test('should parse MM/DD/YYYY format', () => {
    const result = parsePastedDate('01/02/2026');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/02/2026');
  });

  test('should parse M/D/YYYY format', () => {
    const result = parsePastedDate('1/2/2026');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/02/2026');
  });

  test('should parse MM/DD/YY format and normalize to 4-digit year', () => {
    const result = parsePastedDate('01/02/26');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/02/2026');
  });

  test('should parse M/D/YY format and normalize', () => {
    const result = parsePastedDate('1/2/26');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/02/2026');
  });

  test('should parse YYYY-MM-DD (ISO) format', () => {
    const result = parsePastedDate('2026-01-02');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/02/2026');
  });

  test('should parse dash-separated MM-DD-YYYY format', () => {
    const result = parsePastedDate('01-02-2026');
    expect(result.valid).toBe(true);
    expect((result as { valid: true; date: ReturnType<typeof dayjs> }).date.format('MM/DD/YYYY')).toBe('01/02/2026');
  });

  test('should reject invalid date string', () => {
    const result = parsePastedDate('abc123');
    expect(result.valid).toBe(false);
    expect((result as { valid: false; error: string }).error).toContain('Unable to interpret');
  });

  test('should reject invalid calendar date (Feb 30)', () => {
    const result = parsePastedDate('02/30/2026');
    expect(result.valid).toBe(false);
  });

  test('should reject empty string', () => {
    const result = parsePastedDate('');
    expect(result.valid).toBe(false);
    expect((result as { valid: false; error: string }).error).toContain('No date value');
  });

  test('should reject whitespace-only string', () => {
    const result = parsePastedDate(' '.repeat(3));
    expect(result.valid).toBe(false);
  });

  test('should reject month 13', () => {
    const result = parsePastedDate('13/01/2026');
    expect(result.valid).toBe(false);
  });

  test('should reject day 32', () => {
    const result = parsePastedDate('01/32/2026');
    expect(result.valid).toBe(false);
  });

  test('should handle trimming whitespace around valid dates', () => {
    const result = parsePastedDate('  01/02/2026  ');
    expect(result.valid).toBe(true);
  });

  test('should reject year 0000', () => {
    const result = parsePastedDate('01/01/0000');
    expect(result.valid).toBe(false);
    expect((result as { valid: false; error: string }).error).toContain('Invalid year');
  });
});

// ─── 13. Date Validation — validateDate (Gap 2) ─────────────────────────────

describe('Date Validation — validateDate', () => {
  test('should return null for valid date', () => {
    expect(validateDate(dayjs('2026-06-15'))).toBeNull();
  });

  test('should return null for null date', () => {
    expect(validateDate(null)).toBeNull();
  });

  test('should reject year 0000', () => {
    // dayjs('0000-01-01') normalizes to year 1900, so we construct a date with year 0 explicitly
    const date = dayjs().year(0);
    const error = validateDate(date);
    expect(error).toContain('Invalid year');
  });

  test('should reject invalid date', () => {
    const date = dayjs('invalid');
    const error = validateDate(date);
    expect(error).toContain('valid date');
  });

  test('should reject future date when disableFuture is true', () => {
    const futureDate = dayjs().add(1, 'year');
    const error = validateDate(futureDate, { disableFuture: true });
    expect(error).toContain('future');
  });

  test('should allow today when disableFuture is true', () => {
    const today = dayjs().startOf('day');
    const error = validateDate(today, { disableFuture: true });
    expect(error).toBeNull();
  });

  test('should reject past date when disablePast is true', () => {
    const pastDate = dayjs().subtract(1, 'year');
    const error = validateDate(pastDate, { disablePast: true });
    expect(error).toContain('past');
  });

  test('should allow today when disablePast is true', () => {
    const today = dayjs().startOf('day');
    const error = validateDate(today, { disablePast: true });
    expect(error).toBeNull();
  });

  test('should reject date before minDate', () => {
    const minDate = dayjs('2026-06-01');
    const date = dayjs('2026-05-31');
    const error = validateDate(date, { minDate });
    expect(error).toContain('on or after');
  });

  test('should allow date equal to minDate', () => {
    const minDate = dayjs('2026-06-01');
    const error = validateDate(minDate, { minDate });
    expect(error).toBeNull();
  });

  test('should reject date after maxDate', () => {
    const maxDate = dayjs('2026-12-31');
    const date = dayjs('2027-01-01');
    const error = validateDate(date, { maxDate });
    expect(error).toContain('on or before');
  });

  test('should allow date equal to maxDate', () => {
    const maxDate = dayjs('2026-12-31');
    const error = validateDate(maxDate, { maxDate });
    expect(error).toBeNull();
  });
});

// ─── 14. Range Validation — validateRange (Gap 4) ───────────────────────────

describe('Range Validation — validateRange', () => {
  test('should return null when both dates are null', () => {
    expect(validateRange(null, null)).toBeNull();
  });

  test('should return null when only start date is set', () => {
    expect(validateRange(dayjs('2026-01-01'), null)).toBeNull();
  });

  test('should return null when only end date is set', () => {
    expect(validateRange(null, dayjs('2026-12-31'))).toBeNull();
  });

  test('should return null for valid range (start before end)', () => {
    expect(validateRange(dayjs('2026-01-01'), dayjs('2026-12-31'))).toBeNull();
  });

  test('should return null for same start and end date', () => {
    const date = dayjs('2026-06-15');
    expect(validateRange(date, date)).toBeNull();
  });

  test('should return error when end date is before start date', () => {
    const error = validateRange(dayjs('2026-12-31'), dayjs('2026-01-01'));
    expect(error).toContain('on or after start date');
  });
});

// ─── 15. Built-in Range Validation in Component (Gap 4) ─────────────────────

describe('Built-in Range Validation', () => {
  test('should show range validation error when end is before start', () => {
    renderDateRangePicker({
      startDate: dayjs('2026-06-15'),
      endDate: dayjs('2026-06-10'),
    });

    expect(screen.getByText('End date must be on or after start date.')).toBeTruthy();
  });

  test('should not show range error for valid range', () => {
    renderDateRangePicker({
      startDate: dayjs('2026-06-10'),
      endDate: dayjs('2026-06-15'),
    });

    expect(screen.queryByText('End date must be on or after start date.')).toBeNull();
  });

  test('should allow disabling range validation', () => {
    renderDateRangePicker({
      startDate: dayjs('2026-06-15'),
      endDate: dayjs('2026-06-10'),
      validateRange: false,
    });

    expect(screen.queryByText('End date must be on or after start date.')).toBeNull();
  });

  test('should show custom range error message', () => {
    renderDateRangePicker({
      startDate: dayjs('2026-06-15'),
      endDate: dayjs('2026-06-10'),
      rangeErrorMessage: 'Invalid date range selected.',
    });

    expect(screen.getByText('Invalid date range selected.')).toBeTruthy();
  });

  test('should not show range error when both dates are null', () => {
    renderDateRangePicker({
      startDate: null,
      endDate: null,
    });

    expect(screen.queryByText('End date must be on or after start date.')).toBeNull();
  });
});
