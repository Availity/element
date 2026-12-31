import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import dayjs, { Dayjs } from 'dayjs';
import { Box } from '@availity/mui-layout';
import { DateRangePicker } from './DateRangePicker';
import type { DateRangePickerProps } from './DateRangePicker.types';
import { presets } from './presets';

const meta: Meta<typeof DateRangePicker> = {
  title: 'Form Components/Uncontrolled Fields/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  argTypes: {
    startDate: {
      description: 'The current start date value.',
      control: false,
    },
    endDate: {
      description: 'The current end date value.',
      control: false,
    },
    onStartDateChange: {
      description: 'Callback fired when the start date changes.',
      control: false,
    },
    onEndDateChange: {
      description: 'Callback fired when the end date changes.',
      control: false,
    },
    onChange: {
      description: 'Callback fired when any date in the range changes. Provides the full range.',
      control: false,
    },
    startFieldProps: {
      description: 'Props applied to the Start Date Datepicker text field.',
    },
    endFieldProps: {
      description: 'Props applied to the End Date Datepicker text field.',
    },
    shortcuts: {
      description: 'Configurable quick-select shortcuts displayed alongside the calendars.',
      control: false,
    },
    resetLabel: {
      description: 'Label for the reset/clear all action in the shortcuts panel.',
      control: 'text',
      table: { defaultValue: { summary: 'Reset' } },
    },
    minDate: {
      description: 'Minimum selectable date. Applied to both start and end fields.',
      control: false,
    },
    maxDate: {
      description: 'Maximum selectable date. Applied to both start and end fields.',
      control: false,
    },
    disableFuture: {
      description: 'If true, dates after today are disabled.',
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    disablePast: {
      description: 'If true, dates before today are disabled.',
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    clearable: {
      description: 'If true, shows a clear button on each date field.',
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    onReset: {
      description: 'Callback fired when the Reset action is triggered, clearing both dates.',
      control: false,
    },
    disabled: {
      description: 'If true, the component is disabled.',
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    readOnly: {
      description: 'If true, the component is read only.',
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
  },
};

export default meta;

/** Basic DateRangePicker with two independent date fields and a shared dual calendar. */
export const _DateRangePicker: StoryObj<typeof DateRangePicker> = {
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    return (
      <Box sx={{ padding: 2 }}>
        <DateRangePicker
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </Box>
    );
  },
  args: {
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Select start date',
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Select end date',
    },
  },
};

/** DateRangePicker with configurable quick-select shortcuts alongside the calendars. */
export const _WithShortcuts: StoryObj<typeof DateRangePicker> = {
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    return (
      <Box sx={{ padding: 2 }}>
        <DateRangePicker
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </Box>
    );
  },
  args: {
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Select start date',
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Select end date',
    },
    shortcuts: [presets.thisWeek, presets.lastWeek, presets.last7Days, presets.currentMonth, presets.nextMonth],
  },
};

/** DateRangePicker with custom application-defined presets. Applications can create any shortcut
 * using the `DateRangeShortcut` type — they are not limited to the built-in presets. */
export const _CustomPresets: StoryObj<typeof DateRangePicker> = {
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    return (
      <Box sx={{ padding: 2 }}>
        <DateRangePicker
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </Box>
    );
  },
  args: {
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Select start date',
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Select end date',
    },
    shortcuts: [
      {
        label: 'Last Quarter',
        getValue: () => {
          const quarterStart = dayjs().subtract(3, 'month').startOf('month');
          // Align to calendar quarter: Q1=Jan-Mar, Q2=Apr-Jun, Q3=Jul-Sep, Q4=Oct-Dec
          const qMonth = Math.floor(quarterStart.month() / 3) * 3;
          const start = quarterStart.month(qMonth).startOf('month');
          return {
            startDate: start,
            endDate: start.add(2, 'month').endOf('month'),
          };
        },
      },
      {
        label: 'This Quarter',
        getValue: () => {
          const now = dayjs();
          const qMonth = Math.floor(now.month() / 3) * 3;
          const start = now.month(qMonth).startOf('month');
          return {
            startDate: start,
            endDate: start.add(2, 'month').endOf('month'),
          };
        },
      },
      {
        label: 'Last 6 Months',
        getValue: () => ({
          startDate: dayjs().subtract(6, 'month').startOf('month'),
          endDate: dayjs(),
        }),
      },
      {
        label: 'This Year',
        getValue: () => ({
          startDate: dayjs().startOf('year'),
          endDate: dayjs().endOf('year'),
        }),
      },
      {
        label: 'Last Year',
        getValue: () => ({
          startDate: dayjs().subtract(1, 'year').startOf('year'),
          endDate: dayjs().subtract(1, 'year').endOf('year'),
        }),
      },
    ],
  },
};

/** DateRangePicker with future dates disabled — only past dates are selectable. */
export const _PastDatesOnly: StoryObj<typeof DateRangePicker> = {
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    return (
      <Box sx={{ padding: 2 }}>
        <DateRangePicker
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </Box>
    );
  },
  args: {
    disableFuture: true,
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Past dates only',
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Past dates only',
    },
    shortcuts: [presets.last7Days, presets.last30Days, presets.last90Days, presets.yearToDate],
  },
};

/** DateRangePicker with min/max date constraints. */
export const _WithMinMaxDates: StoryObj<typeof DateRangePicker> = {
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    return (
      <Box sx={{ padding: 2 }}>
        <DateRangePicker
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </Box>
    );
  },
  args: {
    minDate: dayjs().subtract(1, 'year'),
    maxDate: dayjs().add(1, 'year'),
    startFieldProps: {
      label: 'Start Date',
      helperText: 'Within the last year to next year',
    },
    endFieldProps: {
      label: 'End Date',
      helperText: 'Within the last year to next year',
    },
  },
};

/** DateRangePicker with clearable fields. */
export const _Clearable: StoryObj<typeof DateRangePicker> = {
  render: (args: DateRangePickerProps) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(dayjs());
    const [endDate, setEndDate] = useState<Dayjs | null>(dayjs().add(7, 'day'));

    return (
      <Box sx={{ padding: 2 }}>
        <DateRangePicker
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </Box>
    );
  },
  args: {
    clearable: true,
    startFieldProps: {
      label: 'Start Date',
    },
    endFieldProps: {
      label: 'End Date',
    },
  },
};

/** Shows disabled and read-only states. */
export const _States: StoryObj<typeof DateRangePicker> = {
  render: () => {
    const today = dayjs();
    const nextWeek = dayjs().add(7, 'day');

    return (
      <Box sx={{ padding: 2 }}>
        <Box sx={{ mb: 4 }}>
          <DateRangePicker
            startDate={today}
            endDate={nextWeek}
            onStartDateChange={() => {}}
            onEndDateChange={() => {}}
            startFieldProps={{ label: 'Disabled Start' }}
            endFieldProps={{ label: 'Disabled End' }}
            disabled
          />
        </Box>
        <Box>
          <DateRangePicker
            startDate={today}
            endDate={nextWeek}
            onStartDateChange={() => {}}
            onEndDateChange={() => {}}
            startFieldProps={{ label: 'Read-Only Start' }}
            endFieldProps={{ label: 'Read-Only End' }}
            readOnly
          />
        </Box>
      </Box>
    );
  },
};
