# @availity/mui-date-range-picker

> Availity MUI DateRangePicker Component — part of the @availity/element design system.

A date range picker with two independent date fields (Start Date / End Date), a shared dual calendar popover, and optional configurable quick-select shortcuts.

## Installation

```bash
yarn add @availity/mui-date-range-picker
```

## Usage

```tsx
import { useState } from 'react';
import { DateRangePicker, presets } from '@availity/mui-date-range-picker';
import type { Dayjs } from 'dayjs';

const MyComponent = () => {
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);

  return (
    <DateRangePicker
      startDate={startDate}
      endDate={endDate}
      onStartDateChange={setStartDate}
      onEndDateChange={setEndDate}
      startFieldProps={{ label: 'Start Date' }}
      endFieldProps={{ label: 'End Date' }}
      shortcuts={[presets.thisWeek, presets.lastWeek, presets.last7Days, presets.currentMonth]}
    />
  );
};
```

## Props

| Prop                | Type                            | Default   | Description                      |
| ------------------- | ------------------------------- | --------- | -------------------------------- |
| `startDate`         | `Dayjs \| null`                 | —         | The current start date value     |
| `endDate`           | `Dayjs \| null`                 | —         | The current end date value       |
| `onStartDateChange` | `(date: Dayjs \| null) => void` | —         | Callback when start date changes |
| `onEndDateChange`   | `(date: Dayjs \| null) => void` | —         | Callback when end date changes   |
| `onChange`          | `(range: DateRange) => void`    | —         | Callback when any date changes   |
| `startFieldProps`   | `DateRangeFieldProps`           | —         | Props for the Start Date field   |
| `endFieldProps`     | `DateRangeFieldProps`           | —         | Props for the End Date field     |
| `shortcuts`         | `DateRangeShortcut[]`           | —         | Quick-select presets             |
| `resetLabel`        | `string`                        | `"Reset"` | Label for the reset action       |
| `minDate`           | `Dayjs`                         | —         | Minimum selectable date          |
| `maxDate`           | `Dayjs`                         | —         | Maximum selectable date          |
| `disableFuture`     | `boolean`                       | `false`   | Disable future dates             |
| `disablePast`       | `boolean`                       | `false`   | Disable past dates               |
| `clearable`         | `boolean`                       | `false`   | Show clear button on fields      |
| `disabled`          | `boolean`                       | `false`   | Disable the component            |
| `readOnly`          | `boolean`                       | `false`   | Make the component read-only     |

## Quick-Select Presets

The package exports common presets that applications can pick from:

```tsx
import { presets } from '@availity/mui-date-range-picker';

// Available presets:
// presets.thisWeek, presets.lastWeek, presets.last7Days,
// presets.last30Days, presets.last90Days, presets.currentMonth,
// presets.previousMonth, presets.nextMonth, presets.yearToDate
```

Custom presets can be created:

```tsx
const customPreset = {
  label: 'Last Quarter',
  getValue: () => ({
    startDate: dayjs().subtract(3, 'month').startOf('month'),
    endDate: dayjs().subtract(1, 'month').endOf('month'),
  }),
};
```

## Accessibility

- Two separate labeled inputs provide explicit Start/End semantics for screen readers
- Tab order: Start Date → End Date → calendar button
- Calendar is an enhancement, not a replacement for direct keyboard entry
- Escape closes the calendar popover
- Shortcuts panel has `role="group"` with `aria-label`
- Calendar popover has `role="dialog"` with `aria-label`
