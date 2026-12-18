import { useState, useCallback, useMemo } from 'react';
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
  ...props
}: DatepickerProps): React.JSX.Element => {
  const [pasteError, setPasteError] = useState<string | null>(null);

  const validationOptions = useMemo(
    () => ({ minDate, maxDate, disableFuture, disablePast }),
    [minDate, maxDate, disableFuture, disablePast]
  );

  // Wrap onChange to add year 0000 validation
  const handleChange = useCallback(
    (date: Dayjs | null) => {
      const error = validateDate(date, validationOptions);
      setPasteError(error);
      if (!error) {
        onChange?.(date);
      }
    },
    [onChange, validationOptions]
  );

  // Paste handler — catches paste events from MUI's contentEditable segments
  const handlePaste = useCallback(
    (event: React.ClipboardEvent) => {
      const text = event.clipboardData.getData('text');
      if (!text) return;

      event.preventDefault();
      const result = parsePastedDate(text);

      if (result.valid) {
        const error = validateDate(result.date, validationOptions);
        if (error) {
          setPasteError(error);
        } else {
          setPasteError(null);
          onChange?.(result.date);
        }
      } else {
        setPasteError(result.error);
      }
    },
    [onChange, validationOptions]
  );

  const hasError = !!pasteError || FieldProps?.error;
  const helperText = pasteError ?? FieldProps?.helperText;

  return (
    <div onPaste={handlePaste}>
      <MuiDatePicker
        {...props}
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
