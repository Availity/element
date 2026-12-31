import dayjs, { Dayjs } from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

/**
 * Supported paste formats in order of specificity.
 * More specific formats are tried first to avoid ambiguity.
 */
const PASTE_FORMATS = [
  'MM/DD/YYYY',
  'M/D/YYYY',
  'MM/DD/YY',
  'M/D/YY',
  'MM-DD-YYYY',
  'M-D-YYYY',
  'MM-DD-YY',
  'M-D-YY',
  'YYYY-MM-DD',
  'MMDDYYYY',
  'MMDDYY',
];

export type ParseResult = { valid: true; date: Dayjs } | { valid: false; error: string };

/**
 * Parse a pasted date string, trying multiple common formats.
 * Returns the parsed Dayjs date or an error message.
 *
 * - Rejects invalid calendar dates (Feb 30, etc.)
 * - Rejects year 0000 or negative years
 * - Normalizes 2-digit years (00–99 → 2000–2099)
 */
export const parsePastedDate = (value: string): ParseResult => {
  const trimmed = value.trim();

  if (!trimmed) {
    return { valid: false, error: 'No date value provided.' };
  }

  for (const format of PASTE_FORMATS) {
    const parsed = dayjs(trimmed, format, true); // strict mode

    if (parsed.isValid()) {
      const year = parsed.year();

      // Reject year 0000 or negative
      if (year <= 0) {
        return { valid: false, error: 'Invalid year. Year must be greater than 0.' };
      }

      return { valid: true, date: parsed };
    }
  }

  // Check if the string contains an explicit 0000 year pattern
  if (/\b0000\b/.test(trimmed)) {
    return { valid: false, error: 'Invalid year. Year must be greater than 0.' };
  }

  return { valid: false, error: 'Unable to interpret the pasted date. Use MM/DD/YYYY format.' };
};

/**
 * Validate a Dayjs date against common rules.
 * Returns an error message string or null if valid.
 */
export const validateDate = (
  date: Dayjs | null,
  options?: {
    minDate?: Dayjs;
    maxDate?: Dayjs;
    disableFuture?: boolean;
    disablePast?: boolean;
  }
): string | null => {
  if (!date) return null;

  if (!date.isValid()) {
    return 'Enter a valid date.';
  }

  const year = date.year();
  if (year <= 0) {
    return 'Invalid year. Year must be greater than 0.';
  }

  if (year < 1000) {
    return 'Enter a valid 4-digit year.';
  }

  if (options?.disableFuture && date.isAfter(dayjs(), 'day')) {
    return 'Date cannot be in the future.';
  }

  if (options?.disablePast && date.isBefore(dayjs(), 'day')) {
    return 'Date cannot be in the past.';
  }

  if (options?.minDate && date.isBefore(options.minDate, 'day')) {
    return `Date must be on or after ${options.minDate.format('MM/DD/YYYY')}.`;
  }

  if (options?.maxDate && date.isAfter(options.maxDate, 'day')) {
    return `Date must be on or before ${options.maxDate.format('MM/DD/YYYY')}.`;
  }

  return null;
};

/**
 * Validate a date range — returns an error for the end date field
 * when the range is invalid.
 */
export const validateRange = (startDate: Dayjs | null, endDate: Dayjs | null): string | null => {
  if (!startDate || !endDate) return null;

  if (endDate.isBefore(startDate, 'day')) {
    return 'End date must be on or after start date.';
  }

  return null;
};
