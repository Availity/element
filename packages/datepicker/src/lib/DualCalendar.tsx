import { useState, useCallback, useRef, useEffect } from 'react';
import { Stack, Box } from '@availity/mui-layout';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { YearCalendar } from '@mui/x-date-pickers/YearCalendar';
import { PickersDay, PickersDayProps } from '@mui/x-date-pickers/PickersDay';
import { NavigatePreviousIcon, NavigateNextIcon, TriangleExpandIcon, TriangleCollapseIcon } from '@availity/mui-icon';
import { Typography } from '@availity/mui-typography';
import { Divider } from '@availity/mui-divider';
import dayjs, { Dayjs } from 'dayjs';

export type DualCalendarProps = {
  /** The current start date. */
  startDate: Dayjs | null;
  /** The current end date. */
  endDate: Dayjs | null;
  /** Callback fired when the start date changes. */
  onStartDateChange: (date: Dayjs | null) => void;
  /** Callback fired when the end date changes. */
  onEndDateChange: (date: Dayjs | null) => void;
  /** Minimum selectable date. */
  minDate?: Dayjs;
  /** Maximum selectable date. */
  maxDate?: Dayjs;
  /** If `true`, dates after today are disabled. */
  disableFuture?: boolean;
  /** If `true`, dates before today are disabled. */
  disablePast?: boolean;
  /** Which field is currently being edited — drives which date gets updated on calendar click. */
  activeField: 'start' | 'end';
  /** Callback fired when the active field changes. */
  onActiveFieldChange: (field: 'start' | 'end') => void;
};

/** Custom day component that highlights the selected range. */
const RangeDay = (props: PickersDayProps & { startDate: Dayjs | null; endDate: Dayjs | null }) => {
  const { day, startDate, endDate, selected: _selected, outsideCurrentMonth, ...other } = props;

  // Don't apply range styling to days outside the displayed month
  if (outsideCurrentMonth) {
    return <PickersDay {...other} day={day} outsideCurrentMonth={outsideCurrentMonth} selected={false} />;
  }

  const isStart = startDate != null && day.isSame(startDate, 'day');
  const isEnd = endDate != null && day.isSame(endDate, 'day');
  const isInRange =
    startDate != null &&
    endDate != null &&
    (day.isAfter(startDate, 'day') || day.isSame(startDate, 'day')) &&
    (day.isBefore(endDate, 'day') || day.isSame(endDate, 'day'));
  const isBetween = isInRange && !isStart && !isEnd;

  const dayOfWeek = day.day();
  const isRowStart = dayOfWeek === 0;
  const isRowEnd = dayOfWeek === 6;

  const rangeBgColor = 'action.selected';
  const endpointBgColor = 'primary.main';
  const roundEdge = '50%';

  const getRangeBorderRadius = () => {
    if (isStart && isEnd) return roundEdge;
    if (isStart) return `${roundEdge} 0 0 ${roundEdge}`;
    if (isEnd) return `0 ${roundEdge} ${roundEdge} 0`;

    if (isBetween) {
      const leftRadius = isRowStart ? roundEdge : '0';
      const rightRadius = isRowEnd ? roundEdge : '0';
      return `${leftRadius} ${rightRadius} ${rightRadius} ${leftRadius}`;
    }

    return '0';
  };

  return (
    <Box
      sx={{
        position: 'relative',
        ...(isInRange && {
          backgroundColor: rangeBgColor,
          borderRadius: getRangeBorderRadius(),
        }),
      }}
    >
      <PickersDay
        {...other}
        day={day}
        outsideCurrentMonth={false}
        selected={isStart || isEnd}
        sx={{
          ...(isStart || isEnd
            ? {
                '&.Mui-selected': {
                  backgroundColor: endpointBgColor,
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '&:focus': {
                    backgroundColor: endpointBgColor,
                  },
                },
              }
            : {}),
        }}
      />
    </Box>
  );
};

const NoHeader = () => null;

type YearPickerOpen = 'none' | 'left' | 'right';

export const DualCalendar = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  minDate,
  maxDate,
  disableFuture = false,
  disablePast = false,
  activeField,
  onActiveFieldChange,
}: DualCalendarProps): React.JSX.Element => {
  // Open to the month of the field being edited:
  // - Start field → startDate on left, left+1 on right
  // - End field → endDate on right, right-1 on left
  const [leftMonth, setLeftMonth] = useState<Dayjs>(() => {
    if (activeField === 'end' && endDate) return endDate.subtract(1, 'month').startOf('month');
    if (startDate) return startDate.startOf('month');
    return dayjs().startOf('month');
  });
  const [rightMonth, setRightMonth] = useState<Dayjs>(() => {
    if (activeField === 'end' && endDate) return endDate.startOf('month');
    if (startDate) return startDate.add(1, 'month').startOf('month');
    return dayjs().add(1, 'month').startOf('month');
  });

  const [yearPickerOpen, setYearPickerOpen] = useState<YearPickerOpen>('none');

  // When the user clicks the other field while the calendar is already open,
  // scroll to that field's date month (only if it's not already visible).
  const prevActiveFieldRef = useRef(activeField);

  useEffect(() => {
    if (prevActiveFieldRef.current === activeField) return;
    prevActiveFieldRef.current = activeField;

    if (activeField === 'end' && endDate) {
      const endMonth = endDate.startOf('month');
      if (!endMonth.isSame(leftMonth, 'month') && !endMonth.isSame(rightMonth, 'month')) {
        setRightMonth(endMonth);
        setLeftMonth(endMonth.subtract(1, 'month'));
      }
    } else if (activeField === 'start' && startDate) {
      const startMonth = startDate.startOf('month');
      if (!startMonth.isSame(leftMonth, 'month') && !startMonth.isSame(rightMonth, 'month')) {
        setLeftMonth(startMonth);
        setRightMonth(startMonth.add(1, 'month'));
      }
    }
  }, [activeField, startDate, endDate, leftMonth, rightMonth]);

  // Prev/next arrows advance both calendars together
  const handlePrevMonth = useCallback(() => {
    setLeftMonth((prev) => prev.subtract(1, 'month'));
    setRightMonth((prev) => prev.subtract(1, 'month'));
  }, []);

  const handleNextMonth = useCallback(() => {
    setLeftMonth((prev) => prev.add(1, 'month'));
    setRightMonth((prev) => prev.add(1, 'month'));
  }, []);

  // Year picker toggles
  const handleLeftHeaderClick = useCallback(() => {
    setYearPickerOpen((prev) => (prev === 'left' ? 'none' : 'left'));
  }, []);

  const handleRightHeaderClick = useCallback(() => {
    setYearPickerOpen((prev) => (prev === 'right' ? 'none' : 'right'));
  }, []);

  // Year selection — sync both calendars to maintain a 1-month gap
  const handleLeftYearSelect = useCallback((date: Dayjs) => {
    setLeftMonth((prev) => {
      const newLeft = prev.year(date.year()).startOf('month');
      setRightMonth(newLeft.add(1, 'month'));
      return newLeft;
    });
    setYearPickerOpen('none');
  }, []);

  const handleRightYearSelect = useCallback((date: Dayjs) => {
    setRightMonth((prev) => {
      const newRight = prev.year(date.year()).startOf('month');
      setLeftMonth(newRight.subtract(1, 'month'));
      return newRight;
    });
    setYearPickerOpen('none');
  }, []);

  const handleDateSelect = useCallback(
    (date: Dayjs | null) => {
      if (!date) return;

      if (activeField === 'start') {
        onStartDateChange(date);
        if (endDate && date.isAfter(endDate, 'day')) {
          onEndDateChange(null);
        }
        onActiveFieldChange('end');
      } else if (startDate && date.isBefore(startDate, 'day')) {
        onStartDateChange(date);
        onEndDateChange(null);
        onActiveFieldChange('end');
      } else {
        onEndDateChange(date);
      }
    },
    [activeField, startDate, endDate, onStartDateChange, onEndDateChange, onActiveFieldChange]
  );

  const calendarSx = {
    width: '310px',
    '& .MuiDayCalendar-header': {
      paddingBottom: '12px',
    },
  } as const;

  const yearCalendarSx = {
    width: '310px',
  } as const;

  const renderDay = useCallback(
    (props: PickersDayProps) => <RangeDay {...props} startDate={startDate} endDate={endDate} />,
    [startDate, endDate]
  );

  const isLeftYearOpen = yearPickerOpen === 'left';
  const isRightYearOpen = yearPickerOpen === 'right';

  const headerButtonSx = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 0.5,
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    borderRadius: 1,
    px: 0.5,
    py: 0.25,
  } as const;

  return (
    <Box>
      {/* Shared navigation header — each label centered over its calendar */}
      <Stack direction="row" alignItems="center" sx={{ pt: 2, px: 1 }}>
        <Box
          component="button"
          onClick={handlePrevMonth}
          aria-label="Previous month"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            p: 0.5,
          }}
        >
          <NavigatePreviousIcon sx={{ color: 'secondary.main', width: 16, height: 16 }} />
        </Box>

        {/* Left label — centered over left calendar */}
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Box
            component="button"
            onClick={handleLeftHeaderClick}
            aria-label={`${leftMonth.format('MMMM YYYY')}, click to select year`}
            sx={headerButtonSx}
          >
            <Typography
              variant="subtitle1"
              component="span"
              sx={{ fontWeight: 400, fontFamily: 'Arial, sans-serif', fontSize: '16px', color: '#000000DE' }}
            >
              {leftMonth.format('MMMM YYYY')}
            </Typography>
            {isLeftYearOpen ? <TriangleCollapseIcon fontSize="xsmall" /> : <TriangleExpandIcon fontSize="xsmall" />}
          </Box>
        </Box>

        {/* Right label — centered over right calendar */}
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Box
            component="button"
            onClick={handleRightHeaderClick}
            aria-label={`${rightMonth.format('MMMM YYYY')}, click to select year`}
            sx={headerButtonSx}
          >
            <Typography
              variant="subtitle1"
              component="span"
              sx={{ fontWeight: 400, fontFamily: 'Arial, sans-serif', fontSize: '16px', color: '#000000DE' }}
            >
              {rightMonth.format('MMMM YYYY')}
            </Typography>
            {isRightYearOpen ? <TriangleCollapseIcon fontSize="xsmall" /> : <TriangleExpandIcon fontSize="xsmall" />}
          </Box>
        </Box>

        <Box
          component="button"
          onClick={handleNextMonth}
          aria-label="Next month"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            p: 0.5,
          }}
        >
          <NavigateNextIcon sx={{ color: 'secondary.main', width: 16, height: 16 }} />
        </Box>
      </Stack>

      {/* Two side-by-side panels */}
      <Stack direction="row" spacing={1} sx={{ px: 1, pb: 2 }}>
        {isLeftYearOpen ? (
          <YearCalendar
            value={leftMonth}
            onChange={handleLeftYearSelect}
            minDate={minDate}
            maxDate={maxDate}
            disableFuture={disableFuture}
            disablePast={disablePast}
            sx={yearCalendarSx}
          />
        ) : (
          <DateCalendar
            key={leftMonth.format('YYYY-MM')}
            value={null}
            onChange={handleDateSelect}
            referenceDate={leftMonth}
            onMonthChange={(month: Dayjs) => {
              setLeftMonth(month);
              setRightMonth(month.add(1, 'month'));
            }}
            minDate={minDate}
            maxDate={maxDate}
            disableFuture={disableFuture}
            disablePast={disablePast}
            slots={{ day: renderDay, calendarHeader: NoHeader }}
            sx={calendarSx}
            dayOfWeekFormatter={(weekday: Dayjs) => weekday.format('dd')}
            views={['day']}
          />
        )}

        <Divider orientation="vertical" flexItem />

        {isRightYearOpen ? (
          <YearCalendar
            value={rightMonth}
            onChange={handleRightYearSelect}
            minDate={minDate}
            maxDate={maxDate}
            disableFuture={disableFuture}
            disablePast={disablePast}
            sx={yearCalendarSx}
          />
        ) : (
          <DateCalendar
            key={rightMonth.format('YYYY-MM')}
            value={null}
            onChange={handleDateSelect}
            referenceDate={rightMonth}
            onMonthChange={(month: Dayjs) => {
              setRightMonth(month);
              setLeftMonth(month.subtract(1, 'month'));
            }}
            minDate={minDate}
            maxDate={maxDate}
            disableFuture={disableFuture}
            disablePast={disablePast}
            slots={{ day: renderDay, calendarHeader: NoHeader }}
            sx={calendarSx}
            dayOfWeekFormatter={(weekday: Dayjs) => weekday.format('dd')}
            views={['day']}
          />
        )}
      </Stack>
    </Box>
  );
};
