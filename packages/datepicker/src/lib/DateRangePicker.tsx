import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { Grid, Stack, Box } from '@availity/mui-layout';
import { Paper } from '@availity/mui-paper';
import { Popper } from '@availity/mui-popper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Fade from '@mui/material/Fade';
import type { Dayjs } from 'dayjs';
import { Datepicker } from './Datepicker';
import { DualCalendar } from './DualCalendar';
import { DateRangeShortcuts } from './DateRangeShortcuts';
import { parsePastedDate, validateDate, validateRange } from './dateRangeUtils';
import type { DateRange, DateRangePickerProps } from './DateRangePicker.types';

export const DateRangePicker = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onChange,
  startFieldProps,
  endFieldProps,
  shortcuts,
  resetLabel = 'Reset',
  minDate,
  maxDate,
  disableFuture = false,
  disablePast = false,
  clearable = false,
  onReset,
  disabled = false,
  readOnly = false,
  validateRange: enableRangeValidation = true,
  rangeErrorMessage,
}: DateRangePickerProps): React.JSX.Element => {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [activeField, setActiveField] = useState<'start' | 'end'>('start');
  const containerRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);

  // Internal validation error state for paste and range errors
  const [startError, setStartError] = useState<string | null>(null);
  const [endError, setEndError] = useState<string | null>(null);

  // Gap 4: Built-in range validation
  const rangeError = useMemo(() => {
    if (!enableRangeValidation) return null;
    const error = validateRange(startDate, endDate);
    if (error && rangeErrorMessage) return rangeErrorMessage;
    return error;
  }, [startDate, endDate, enableRangeValidation, rangeErrorMessage]);

  // Compute the final error state for each field
  const startFieldError = startError ?? null;
  const endFieldError = endError ?? rangeError ?? null;

  // Notify parent of range changes
  const handleRangeChange = useCallback(
    (range: DateRange) => {
      onChange?.(range);
    },
    [onChange]
  );

  const validationOptions = useMemo(
    () => ({ minDate, maxDate, disableFuture, disablePast }),
    [minDate, maxDate, disableFuture, disablePast]
  );

  const handleStartDateChange = useCallback(
    (date: Dayjs | null) => {
      // Skip validation for incomplete dates (user still typing)
      if (date && !date.isValid()) {
        setStartError(null);
        return;
      }
      const error = validateDate(date, validationOptions);
      setStartError(error);
      if (!error) {
        onStartDateChange(date);
        handleRangeChange({ startDate: date, endDate });
      }
    },
    [onStartDateChange, endDate, handleRangeChange, validationOptions]
  );

  const handleEndDateChange = useCallback(
    (date: Dayjs | null) => {
      // Skip validation for incomplete dates (user still typing)
      if (date && !date.isValid()) {
        setEndError(null);
        return;
      }
      const error = validateDate(date, validationOptions);
      setEndError(error);
      if (!error) {
        onEndDateChange(date);
        handleRangeChange({ startDate, endDate: date });
      }
    },
    [onEndDateChange, startDate, handleRangeChange, validationOptions]
  );

  const handleReset = useCallback(() => {
    onStartDateChange(null);
    onEndDateChange(null);
    setStartError(null);
    setEndError(null);
    handleRangeChange({ startDate: null, endDate: null });
    onReset?.();
  }, [onStartDateChange, onEndDateChange, handleRangeChange, onReset]);

  const handleShortcutSelect = useCallback(
    (range: DateRange) => {
      onStartDateChange(range.startDate);
      onEndDateChange(range.endDate);
      setStartError(null);
      setEndError(null);
      handleRangeChange(range);
      setCalendarOpen(false);
    },
    [onStartDateChange, onEndDateChange, handleRangeChange]
  );

  const handleCalendarStartChange = useCallback(
    (date: Dayjs | null) => {
      setStartError(null);
      onStartDateChange(date);
      handleRangeChange({ startDate: date, endDate });
    },
    [onStartDateChange, endDate, handleRangeChange]
  );

  const handleCalendarEndChange = useCallback(
    (date: Dayjs | null) => {
      setEndError(null);
      onEndDateChange(date);
      handleRangeChange({ startDate, endDate: date });
      // Close the popup once both dates are selected — consistent with
      // shortcut behavior and standard date-range-picker UX.
      if (date) {
        setCalendarOpen(false);
      }
    },
    [onEndDateChange, startDate, handleRangeChange]
  );

  // Gap 1: Paste handler with multi-format support — capture phase
  // intercepts before MUI's DateField processes the paste.
  const handleStartPaste = useCallback(
    (event: React.ClipboardEvent) => {
      const text = event.clipboardData.getData('text');
      if (!text) return;

      event.preventDefault();
      event.stopPropagation();
      const result = parsePastedDate(text);

      if (result.valid) {
        const error = validateDate(result.date, { ...validationOptions, maxDate: endDate ?? maxDate });
        if (error) {
          setStartError(error);
        } else {
          setStartError(null);
          onStartDateChange(result.date);
          handleRangeChange({ startDate: result.date, endDate });
        }
      } else {
        setStartError(result.error);
      }
    },
    [onStartDateChange, endDate, maxDate, handleRangeChange, validationOptions]
  );

  const handleEndPaste = useCallback(
    (event: React.ClipboardEvent) => {
      const text = event.clipboardData.getData('text');
      if (!text) return;

      event.preventDefault();
      event.stopPropagation();
      const result = parsePastedDate(text);

      if (result.valid) {
        const error = validateDate(result.date, { ...validationOptions, minDate: startDate ?? minDate });
        if (error) {
          setEndError(error);
        } else {
          setEndError(null);
          onEndDateChange(result.date);
          handleRangeChange({ startDate, endDate: result.date });
        }
      } else {
        setEndError(result.error);
      }
    },
    [onEndDateChange, startDate, minDate, handleRangeChange, validationOptions]
  );

  const openCalendar = useCallback(
    (field: 'start' | 'end') => {
      if (disabled || readOnly) return;
      setActiveField(field);
      setCalendarOpen(true);
    },
    [disabled, readOnly]
  );

  const handleClickAway = useCallback((event: MouseEvent | TouchEvent) => {
    if (containerRef.current?.contains(event.target as Node)) {
      return;
    }
    setCalendarOpen(false);
  }, []);

  // Close calendar on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && calendarOpen) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [calendarOpen]);

  return (
    <Box ref={containerRef}>
      <Grid container spacing={2} ref={anchorRef}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <div onPasteCapture={handleStartPaste}>
            <Datepicker
              value={startDate}
              onChange={handleStartDateChange}
              FieldProps={{
                label: 'Start Date',
                ...startFieldProps,
                error: !!startFieldError || startFieldProps?.error,
                helperText: startFieldError ?? startFieldProps?.helperText,
                inputProps: {
                  ...startFieldProps?.inputProps,
                  onFocus: () => openCalendar('start'),
                  'aria-label':
                    startFieldProps?.inputProps?.['aria-label'] ?? startFieldProps?.label?.toString() ?? 'Start Date',
                },
              }}
              minDate={minDate}
              maxDate={endDate && startDate && !endDate.isBefore(startDate, 'day') ? endDate : (maxDate ?? undefined)}
              disableFuture={disableFuture}
              disablePast={disablePast}
              clearable={clearable}
              disabled={disabled}
              readOnly={readOnly}
              open={false}
              onOpen={() => openCalendar('start')}
              onClose={() => {
                /* handled by our popper */
              }}
            />
          </div>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <div onPasteCapture={handleEndPaste}>
            <Datepicker
              value={endDate}
              onChange={handleEndDateChange}
              FieldProps={{
                label: 'End Date',
                ...endFieldProps,
                error: !!endFieldError || endFieldProps?.error,
                helperText: endFieldError ?? endFieldProps?.helperText,
                inputProps: {
                  ...endFieldProps?.inputProps,
                  onFocus: () => openCalendar('end'),
                  'aria-label':
                    endFieldProps?.inputProps?.['aria-label'] ?? endFieldProps?.label?.toString() ?? 'End Date',
                },
              }}
              minDate={startDate?.startOf('day') ?? minDate ?? undefined}
              maxDate={maxDate}
              disableFuture={disableFuture}
              disablePast={disablePast}
              clearable={clearable}
              disabled={disabled}
              readOnly={readOnly}
              open={false}
              onOpen={() => openCalendar('end')}
              onClose={() => {
                /* handled by our popper */
              }}
            />
          </div>
        </Grid>
      </Grid>

      <Popper
        open={calendarOpen}
        anchorEl={anchorRef.current}
        placement="bottom-start"
        transition
        sx={{ zIndex: 'modal' }}
        role="dialog"
        aria-label="Date range calendar"
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={200}>
            <div>
              <ClickAwayListener onClickAway={handleClickAway}>
                <Paper
                  elevation={0}
                  sx={{
                    marginTop: '4px',
                    overflow: 'hidden',
                    border: 'none',
                    boxShadow: '0px 5px 5px -3px #00000033, 0px 8px 10px 1px #00000033, 0px 3px 14px 2px #0000001F',
                  }}
                >
                  <Stack direction="row">
                    {shortcuts && shortcuts.length > 0 && (
                      <DateRangeShortcuts
                        shortcuts={shortcuts}
                        onShortcutSelect={handleShortcutSelect}
                        onReset={handleReset}
                        resetLabel={resetLabel}
                        resetDisabled={startDate == null && endDate == null}
                      />
                    )}
                    <DualCalendar
                      startDate={startDate}
                      endDate={endDate}
                      onStartDateChange={handleCalendarStartChange}
                      onEndDateChange={handleCalendarEndChange}
                      minDate={minDate}
                      maxDate={maxDate}
                      disableFuture={disableFuture}
                      disablePast={disablePast}
                      activeField={activeField}
                      onActiveFieldChange={setActiveField}
                    />
                  </Stack>
                </Paper>
              </ClickAwayListener>
            </div>
          </Fade>
        )}
      </Popper>
    </Box>
  );
};
