import type { Dayjs } from 'dayjs';
import type { DatepickerProps } from '@availity/mui-datepicker';

/** Represents a date range with start and end dates. */
export type DateRange = {
  startDate: Dayjs | null;
  endDate: Dayjs | null;
};

/** A configurable quick-select shortcut for common date ranges. */
export type DateRangeShortcut = {
  /** Display label for the shortcut button. */
  label: string;
  /** Function that returns the start and end dates for this shortcut. */
  getValue: () => DateRange;
};

/** Props applied to the Start Date or End Date field. */
export type DateRangeFieldProps = DatepickerProps['FieldProps'];

export type DateRangePickerProps = {
  /** The current start date value. */
  startDate: Dayjs | null;
  /** The current end date value. */
  endDate: Dayjs | null;
  /** Callback fired when the start date changes. */
  onStartDateChange: (date: Dayjs | null) => void;
  /** Callback fired when the end date changes. */
  onEndDateChange: (date: Dayjs | null) => void;
  /** Callback fired when any date in the range changes. Provides the full range. */
  onChange?: (range: DateRange) => void;
  /** Props applied to the Start Date `Datepicker` text field. */
  startFieldProps?: DateRangeFieldProps;
  /** Props applied to the End Date `Datepicker` text field. */
  endFieldProps?: DateRangeFieldProps;
  /** Configurable quick-select shortcuts displayed alongside the calendars.
   * Applications determine which presets are appropriate.
   * When omitted, no shortcuts panel is shown.
   */
  shortcuts?: DateRangeShortcut[];
  /** Label for the reset/clear all action in the shortcuts panel.
   * @default "Reset"
   */
  resetLabel?: string;
  /** Minimum selectable date. Applied to both start and end fields. */
  minDate?: Dayjs;
  /** Maximum selectable date. Applied to both start and end fields. */
  maxDate?: Dayjs;
  /** If `true`, dates after today are disabled. @default false */
  disableFuture?: boolean;
  /** If `true`, dates before today are disabled. @default false */
  disablePast?: boolean;
  /** If `true`, shows a clear button on each date field. @default false */
  clearable?: boolean;
  /** Callback fired when the Reset action is triggered, clearing both dates. */
  onReset?: () => void;
  /** If `true`, the component is disabled. @default false */
  disabled?: boolean;
  /** If `true`, the component is read only. @default false */
  readOnly?: boolean;
  /** If `true`, enables built-in range validation that shows an error when
   * end date is before start date. @default true */
  validateRange?: boolean;
  /** Custom error message for invalid range. Only used when `validateRange` is true.
   * @default "End date must be on or after start date."
   */
  rangeErrorMessage?: string;
};
