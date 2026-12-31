import { Button } from '@availity/mui-button';
import { Stack } from '@availity/mui-layout';
import type { DateRange, DateRangeShortcut } from './DateRangePicker.types';

export type DateRangeShortcutsProps = {
  /** Array of shortcut definitions to display. */
  shortcuts: DateRangeShortcut[];
  /** Callback fired when a shortcut is selected. */
  onShortcutSelect: (range: DateRange) => void;
  /** Callback fired when the reset action is triggered. */
  onReset: () => void;
  /** Label for the reset action.
   * @default "Reset"
   */
  resetLabel?: string;
  /** If `true`, the reset button is disabled (e.g. when no dates are selected).
   * @default false
   */
  resetDisabled?: boolean;
};

export const DateRangeShortcuts = ({
  shortcuts,
  onShortcutSelect,
  onReset,
  resetLabel = 'Reset',
  resetDisabled = false,
}: DateRangeShortcutsProps): React.JSX.Element => (
  <Stack
    spacing={1}
    sx={{
      minWidth: '140px',
      padding: 2,
    }}
    role="group"
    aria-label="Date range shortcuts"
  >
    {shortcuts.map((shortcut) => (
      <Button
        key={shortcut.label}
        color="tertiary"
        size="medium"
        onClick={() => onShortcutSelect(shortcut.getValue())}
        sx={{
          justifyContent: 'center',
          whiteSpace: 'nowrap',
          border: '1px solid',
          borderColor: 'secondary.main',
          color: 'secondary.main',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 700,
          fontSize: '14px',
        }}
      >
        {shortcut.label}
      </Button>
    ))}
    <Button
      color="primary"
      size="medium"
      onClick={onReset}
      disabled={resetDisabled}
      aria-label={resetLabel}
      sx={{
        mt: 1,
        textTransform: 'none',
        '&.Mui-disabled': {
          backgroundColor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      }}
    >
      {resetLabel}
    </Button>
  </Stack>
);
