import { useState, useCallback, useMemo, useEffect } from 'react';
import { CalendarDaysIcon } from '@availity/mui-icon';
import { DatePicker as MuiDatePicker, DatePickerProps as MuiDatePickerProps } from '@mui/x-date-pickers/DatePicker';
import type { Dayjs } from 'dayjs';

import { PickerFieldUISlotProps } from '@mui/x-date-pickers/internals';
import { AvTextFieldAdditionalProps, PickersTextField } from './PickersTextField';
import { parsePastedDate, validateDate } from './dateUtils';

export type DatepickerProps = {
  value?: Dayjs | null | undefined;
  /** Props applied to the `PickersTextField` component */
  FieldProps?: PickerFieldUISlotProps['textField'] & AvTextFieldAdditionalProps;
  /** Determines where the Calendar will be placed when opened.
   * @default bottom-start
   */
  placement?: 'bottom-start' | 'bottom' | 'bottom-end';
  /** Determines if the clear button appears in the action bar and input. _No custom onClear available_ */
  clearable?: boolean;
  /** Callback fired when the value changes. */
  onChange?: (value: Dayjs | null) => void;
} &
  // TODO: v3 BREAKING CHANGE add onClear and remove action bar clear button
  // & Pick<ExportedPickerFieldUIProps, 'onClear' | 'clearable'>
  Omit<
    MuiDatePickerProps<false>,
    | 'components'
    | 'componentsProps'
    | 'desktopModeMediaQuery'
    | 'DialogProps'
    | 'OpenPickerButtonProps'
    | 'openTo'
    | 'orientation'
    | 'PaperProps'
    | 'PopperProps'
    | 'reduceAnimations'
    | 'renderInput'
    | 'rifmFormatter'
    | 'showToolbar'
    | 'slots'
    | 'slotProps'
    | 'ToolbarComponent'
    | 'toolbarFormat'
    | 'toolbarPlaceholder'
    | 'toolbarTitle'
    | 'TransitionComponent'
    | 'value'
  >;

const paperProps = { elevation: 8, variant: 'elevation', sx: { marginTop: '4px' } } as const;

export const Datepicker = ({
  FieldProps,
  placement = 'bottom-start',
  clearable,
  onChange,
  minDate,
  maxDate,
  disableFuture,
  disablePast,
  value: valueProp,
  ...props
}: DatepickerProps): React.JSX.Element => {
  const [pasteError, setPasteError] = useState<string | null>(null);

  // MUI's controlled DateField expects `value` to update after every
  // `onChange`, including for incomplete dates (e.g., typing "2" in the
  // YYYY section). If `value` doesn't update, MUI's internal timeout
  // clears all sections — wiping the user's partially-typed input.
  //
  // To avoid leaking invalid dates to the parent while still satisfying
  // MUI's contract, we hold incomplete dates as a local `pendingValue`.
  const [pendingValue, setPendingValue] = useState<Dayjs | null>(null);

  // Clear pending value when the external value changes (calendar click,
  // shortcut selection, paste, or parent state update).
  useEffect(() => {
    setPendingValue(null);
  }, [valueProp]);

  // Feed MUI the pending value while the user is typing, otherwise the
  // parent-controlled value.
  const value = pendingValue ?? valueProp ?? null;

  const validationOptions = useMemo(
    () => ({ minDate, maxDate, disableFuture, disablePast }),
    [minDate, maxDate, disableFuture, disablePast]
  );

  // Wrap onChange to add year 0000 / min-max validation.
  const handleChange = useCallback(
    (date: Dayjs | null) => {
      if (date && !date.isValid()) {
        // The date is invalid but all sections are filled (MUI only fires
        // onChange once every section has a value). This means the composed
        // date is structurally invalid — e.g., year "0000" fails strict
        // parsing. Store in pendingValue for MUI but show an error.
        setPendingValue(date);
        setPasteError('Enter a valid date.');
        return;
      }
      if (date && date.year() < 1000) {
        // Partially-typed year (MUI pads "2" → 0002, "20" → 0020, etc.)
        // or genuinely invalid year like 0909 or 0000. Store in pendingValue
        // for MUI but don't forward to parent — the incomplete year would
        // falsely trigger min/max errors.
        setPendingValue(date);
        setPasteError(date.year() <= 0 ? 'Invalid year. Year must be greater than 0.' : 'Enter a valid 4-digit year.');
        return;
      }
      // Complete date — clear pending, validate, and forward to parent.
      setPendingValue(null);
      const error = validateDate(date, validationOptions);
      setPasteError(error);
      onChange?.(date);
    },
    [onChange, validationOptions]
  );

  // Paste handler — intercept in capture phase BEFORE MUI's DateField
  // processes the paste and corrupts the section state.
  const handlePaste = useCallback(
    (event: React.ClipboardEvent) => {
      const text = event.clipboardData.getData('text');
      if (!text) return;

      // Stop the event before MUI sees it
      event.preventDefault();
      event.stopPropagation();

      const result = parsePastedDate(text);

      if (result.valid) {
        const error = validateDate(result.date, validationOptions);
        if (error) {
          setPasteError(error);
        } else {
          setPasteError(null);
          setPendingValue(null);
          onChange?.(result.date);
        }
      } else {
        setPasteError(result.error);
      }
    },
    [onChange, validationOptions]
  );

  const hasError = !!pasteError || !!FieldProps?.error;
  const helperText = pasteError ?? FieldProps?.helperText;

  return (
    <div onPasteCapture={handlePaste}>
      <MuiDatePicker
        {...props}
        value={value}
        onChange={handleChange}
        minDate={minDate}
        maxDate={maxDate}
        disableFuture={disableFuture}
        disablePast={disablePast}
        dayOfWeekFormatter={(weekday: Dayjs) => weekday.format('dd')}
        slotProps={{
          // TODO: v3 BREAKING CHANGE remove action bar
          actionBar: {
            actions: clearable ? ['clear'] : [],
          },
          desktopPaper: paperProps,
          mobilePaper: {
            ...paperProps,
            'aria-label': FieldProps?.label?.toString() || FieldProps?.inputProps?.['aria-label'] || 'Date picker',
            'aria-labelledby': FieldProps?.inputProps?.['aria-labelledby'] || undefined,
          },
          // TODO: v3 add onClear to field
          field: { clearable },
          textField: {
            ...FieldProps,
            error: hasError,
            helperText,
          },
          popper: {
            placement,
            'aria-label': FieldProps?.label?.toString() || FieldProps?.inputProps?.['aria-label'] || 'Date picker',
            'aria-labelledby': FieldProps?.inputProps?.['aria-labelledby'] || undefined,
          },
          openPickerIcon: {
            fontSize: 'xsmall',
          },
        }}
        slots={{
          openPickerIcon: CalendarDaysIcon,
          textField: PickersTextField,
        }}
      />
    </div>
  );
};
