import dayjs from 'dayjs';
import type { DateRangeShortcut } from './DateRangePicker.types';

/**
 * Common date range presets. Applications can use these directly
 * or create custom presets using the `DateRangeShortcut` type.
 *
 * @example
 * ```tsx
 * <DateRangePicker
 *   shortcuts={[presets.thisWeek, presets.last7Days, presets.currentMonth]}
 *   // ...other props
 * />
 * ```
 */
export const presets = {
  thisWeek: {
    label: 'This Week',
    getValue: () => ({
      startDate: dayjs().startOf('week'),
      endDate: dayjs().endOf('week'),
    }),
  },
  lastWeek: {
    label: 'Last Week',
    getValue: () => ({
      startDate: dayjs().subtract(1, 'week').startOf('week'),
      endDate: dayjs().subtract(1, 'week').endOf('week'),
    }),
  },
  last7Days: {
    label: 'Last 7 Days',
    getValue: () => ({
      startDate: dayjs().subtract(6, 'day'),
      endDate: dayjs(),
    }),
  },
  last30Days: {
    label: 'Last 30 Days',
    getValue: () => ({
      startDate: dayjs().subtract(29, 'day'),
      endDate: dayjs(),
    }),
  },
  last90Days: {
    label: 'Last 90 Days',
    getValue: () => ({
      startDate: dayjs().subtract(89, 'day'),
      endDate: dayjs(),
    }),
  },
  currentMonth: {
    label: 'Current Month',
    getValue: () => ({
      startDate: dayjs().startOf('month'),
      endDate: dayjs().endOf('month'),
    }),
  },
  previousMonth: {
    label: 'Previous Month',
    getValue: () => ({
      startDate: dayjs().subtract(1, 'month').startOf('month'),
      endDate: dayjs().subtract(1, 'month').endOf('month'),
    }),
  },
  nextMonth: {
    label: 'Next Month',
    getValue: () => ({
      startDate: dayjs().add(1, 'month').startOf('month'),
      endDate: dayjs().add(1, 'month').endOf('month'),
    }),
  },
  yearToDate: {
    label: 'Year to Date',
    getValue: () => ({
      startDate: dayjs().startOf('year'),
      endDate: dayjs(),
    }),
  },
} satisfies Record<string, DateRangeShortcut>;
