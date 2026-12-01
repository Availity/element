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
 * Default message shown when the error appears to be technical/internal.
 * Prevents stack traces and internal details from being displayed to users.
 */
export const DEFAULT_UPLOAD_ERROR = 'Oops! There was an issue trying to upload your attachment.';

/**
 * Patterns that indicate a technical error that should NOT be shown to users.
 * If an error matches any of these, show the generic DEFAULT_UPLOAD_ERROR instead.
 */
const TECHNICAL_ERROR_PATTERNS: RegExp[] = [
  // Stack traces (Java, JavaScript, Python, etc.)
  /\s+at\s+[\w$.]+\(.*:\d+\)/i, // "    at com.example.Class.method(File.java:42)"
  /\s+at\s+[\w$.]+\s+\(.*:\d+:\d+\)/i, // "    at Object.func (file.js:10:5)"
  /^\s*at\s+/m, // Line starting with "at " (stack frame)
  /Traceback \(most recent call last\)/i, // Python traceback
  /File ".*", line \d+/i, // Python stack frame

  // Exception class names
  /\b\w+Exception\b/i, // NullPointerException, IOException, etc.
  /\b\w+Error:/i, // TypeError:, ReferenceError:, etc.
  /^Error:/i, // "Error: something"

  // TUS/HTTP internal errors
  /tus:\s*(failed|error|unexpected)/i, // "tus: failed to upload"
  /HTTP\s+\d{3}\b/i, // "HTTP 500", "HTTP 403"
  /status\s*(code)?\s*[:=]?\s*[45]\d{2}/i, // "status code: 500", "status=404"

  // Technical jargon that wouldn't be in user messages
  /\bnull\s*pointer\b/i,
  /\bundefined\s+is\s+not\b/i,
  /\bcannot\s+read\s+propert/i,
  /\bECONNREFUSED\b/i,
  /\bETIMEDOUT\b/i,
  /\bENOTFOUND\b/i,
  /\bsocket\s+hang\s+up\b/i,

  // Very long messages (likely dumps, not user messages)
  /^.{500,}$/, // Over 500 characters
];

/**
 * Known error patterns that should be transformed to friendlier messages.
 */
const FRIENDLY_ERROR_MAPPINGS: ErrorMapping[] = [
  {
    pattern: /but has an extension for/i,
    friendlyMessage: 'File format does not match file extension.',
  },
  {
    pattern: /tus: failed to upload/i,
    friendlyMessage: 'Oops! There was an issue trying to upload your attachment.',
  },
];

/**
 * Determines if an error message looks like a technical error (stack trace, exception, etc.)
 * that should not be shown to users.
 */
export const isTechnicalError = (errorMessage: string): boolean => {
  if (!errorMessage || !errorMessage.trim()) return true;
  return TECHNICAL_ERROR_PATTERNS.some((pattern) => pattern.test(errorMessage));
};

/**
 * Converts error messages to user-friendly text.
 * - Technical errors (stack traces, exceptions) → generic message
 * - Known patterns → specific friendly message
 * - Everything else → shown as-is (trusted server messages)
 */
export const friendlyErrorMessage = (errorMessage: string): string => {
  // Block technical errors / stack traces
  if (isTechnicalError(errorMessage)) {
    return DEFAULT_UPLOAD_ERROR;
  }

  // Check for known patterns that have specific friendly messages
  const mapping = FRIENDLY_ERROR_MAPPINGS.find(({ pattern }) => pattern.test(errorMessage));
  if (mapping) {
    return mapping.friendlyMessage;
  }

  // Trust all other messages (upload-core, vault Upload-Message header, etc.)
  return errorMessage;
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
