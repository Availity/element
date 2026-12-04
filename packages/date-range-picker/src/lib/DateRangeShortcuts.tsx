import { Button } from '@availity/mui-button';
import { Stack, Box } from '@availity/mui-layout';
import ButtonBase from '@mui/material/ButtonBase';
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
          borderColor: 'secondary.main', // #5E616E
          color: 'secondary.main', // #5E616E
          fontFamily: 'Arial, sans-serif',
          fontWeight: 700,
          fontSize: '14px',
        }}
      >
        {shortcut.label}
      </Button>
    ))}
    <Box sx={{ textAlign: 'center', mt: 1 }}>
      <ButtonBase
        onClick={onReset}
        disabled={resetDisabled}
        aria-label={resetLabel}
        sx={{
          width: '100%',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 700,
          fontSize: '16px',
          color: 'primary.main', // #1552BC
          backgroundColor: 'transparent',
          border: 'none',
          borderRadius: 1,
          px: 2,
          py: 0.75,
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: 'action.hover',
          },
          '&.Mui-disabled': {
            backgroundColor: 'action.disabledBackground', // #0000001F
            color: 'action.disabled', // #00000042
            cursor: 'default',
          },
        }}
      >
        {resetLabel}
      </ButtonBase>
    </Box>
  </Stack>
);
