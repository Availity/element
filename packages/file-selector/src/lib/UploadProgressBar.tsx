import { ChangeEvent, FormEventHandler, useState } from 'react';
import { Button, IconButton } from '@availity/mui-button';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@availity/mui-dialog';
import { InputAdornment } from '@availity/mui-form-utils';
import { EyeIcon, EyeSlashIcon, WarningTriangleIcon } from '@availity/mui-icon';
import { Box } from '@availity/mui-layout';
import { ListItemText } from '@availity/mui-list';
import { LinearProgress } from '@availity/mui-progress';
import { TextField } from '@availity/mui-textfield';
import type Upload from '@availity/upload-core';

export type UploadProgressBarProps = {
  /**
   * The upload instance returned by creating a new Upload via @availity/upload-core.
   */
  upload: Upload;
  /**
   * Callback function to hook into the onProgress within the Upload instance provided in the upload prop.
   */
  onProgress?: (upload: Upload) => void;
  /**
   * Callback function to hook into the onSuccess within the Upload instance provided in the upload prop.
   */
  onSuccess?: (upload: Upload) => void;
  /**
   * Callback function to hook into the onError within the Upload instance provided in the upload prop.
   */
  onError?: (upload: Upload) => void;
};

type ErrorMapping = {
  pattern: RegExp;
  friendlyMessage: string;
};

/**
 * Default message shown when the server error does not match any known pattern.
 * Prevents stack traces and internal details from being displayed to users.
 */
export const DEFAULT_UPLOAD_ERROR = 'Oops! There was an issue trying to upload your attachment.';

/**
 * Known error messages from @availity/upload-core that should be shown as-is.
 * These are intentional, user-facing messages that should not be transformed.
 */
const KNOWN_UPLOAD_CORE_MESSAGES = [
  'Incorrect password',
  'Maximum password attempts reached',
  'Encrypted files require a password',
  'Decrypting file',
  'Failed AV scan',
  'File upload rejected',
  'Document is too large',
  'File name contains characters not allowed',
  'preStart validation failed',
  'AV scan timed out, max retries exceeded',
  'Document type',
  'is not allowed',
];

/**
 * Known error patterns from vault/TUS that have specific user-facing messages.
 * Any error that does NOT match a pattern here AND is not in KNOWN_UPLOAD_CORE_MESSAGES
 * will show the DEFAULT_UPLOAD_ERROR.
 */
const KNOWN_ERROR_PATTERNS: ErrorMapping[] = [
  {
    pattern: /but has an extension for/i,
    friendlyMessage: 'File format does not match file extension.',
  },
  {
    pattern: /tus: failed to upload/i,
    friendlyMessage: 'Oops! There was an issue trying to upload your attachment.',
  },
];

export const friendlyErrorMessage = (errorMessage: string): string => {
  // Preserve known upload-core messages without transformation
  if (KNOWN_UPLOAD_CORE_MESSAGES.some((msg) => errorMessage.includes(msg))) {
    return errorMessage;
  }

  const mapping = KNOWN_ERROR_PATTERNS.find(({ pattern }) => pattern.test(errorMessage));
  return mapping ? mapping.friendlyMessage : DEFAULT_UPLOAD_ERROR;
};

export const UploadProgressBar = ({ upload, onProgress, onError, onSuccess }: UploadProgressBarProps) => {
  const [statePercentage, setStatePercentage] = useState(upload.percentage || 0);
  const [errorMessage, setErrorMessage] = useState(
    upload.errorMessage ? friendlyErrorMessage(upload.errorMessage) : ''
  );
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOnProgress = () => {
    setStatePercentage(upload.percentage);
    setErrorMessage('');

    if (onProgress) onProgress(upload);
  };

  const handleOnError = () => {
    setErrorMessage(upload.errorMessage ? friendlyErrorMessage(upload.errorMessage) : 'Error');

    if (onError) onError(upload);
  };

  const handleOnSuccess = () => {
    setStatePercentage(100);
    setErrorMessage('');

    if (onSuccess) onSuccess(upload);
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
    setPassword('');
  };

  const verifyPassword: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    upload.sendPassword(password);
    toggleModal();
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  upload.onProgress.push(handleOnProgress);
  upload.onSuccess.push(handleOnSuccess);
  upload.onError.push(handleOnError);

  return errorMessage ? (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: '4px' }}>
      <ListItemText
        slotProps={{ primary: { color: 'text.error', variant: 'body2', component: 'div' } }}
        sx={{ wordWrap: 'break-word' }}
      >
        <WarningTriangleIcon sx={{ verticalAlign: 'middle', mt: '-2px' }} /> {errorMessage}
      </ListItemText>
      {upload.status === 'encrypted' && (
        <div className="pwRequired">
          <Button color="secondary" size="small" onClick={toggleModal}>
            Enter Password
          </Button>
          <Dialog open={modalOpen} onClose={toggleModal}>
            <form onSubmit={verifyPassword}>
              <DialogTitle>Enter Password</DialogTitle>
              <DialogContent>
                <TextField
                  type={showPassword ? 'text' : 'password'}
                  name="upload-password"
                  label="Password"
                  onChange={handlePasswordChange}
                  autoFocus
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          title="password visibility"
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                        >
                          {showPassword ? <EyeIcon fontSize="small" /> : <EyeSlashIcon fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </DialogContent>
              <DialogActions>
                <Button color="primary" type="submit">
                  Ok
                </Button>
              </DialogActions>
            </form>
          </Dialog>
        </div>
      )}
    </Box>
  ) : (
    <LinearProgress value={statePercentage} aria-label={`${upload.file.name}-progress`} />
  );
};
