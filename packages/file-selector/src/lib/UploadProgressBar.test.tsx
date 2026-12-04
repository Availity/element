import { render, screen } from '@testing-library/react';
import Upload from '@availity/upload-core';

import { UploadProgressBar, friendlyErrorMessage, isTechnicalError, DEFAULT_UPLOAD_ERROR } from './UploadProgressBar';

describe('UploadProgressBar', () => {
  test('should render successfully', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: '',
      file: {
        name: 'test',
      },
      percentage: 50,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('50%')).toBeTruthy();
  });

  test('should show user-friendly message for normal errors', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'Failed AV scan',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('Failed AV scan')).toBeTruthy();
  });

  test('should intercept file extension error message', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: '.txt is application&#x2f;pdf but has an extension for text&#x2f;plain',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('File format does not match file extension.')).toBeTruthy();
  });

  test('should show default error for Java stack trace', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage:
        'java.lang.NullPointerException\n\tat com.availity.vault.upload.FileProcessor.process(FileProcessor.java:42)\n\tat com.availity.vault.upload.UploadHandler.handle(UploadHandler.java:108)',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText(DEFAULT_UPLOAD_ERROR)).toBeTruthy();
  });

  test('should show default error for TUS failure', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'tus: failed to upload chunk, server responded with 500',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText(DEFAULT_UPLOAD_ERROR)).toBeTruthy();
  });

  test('should show default error for TUS unexpected response (from ticket screenshot)', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage:
        'tus: unexpected response while creating upload, originated from request (method: POST, url: https://qa-essentials.availity.com/cloud/web/api/vault/upload/v1/resumable/oCQXpGV, response code: 400, response text: , request id: n/a)',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText(DEFAULT_UPLOAD_ERROR)).toBeTruthy();
  });

  test('should allow passwords for encrypted files', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'Encrypted files require a password',
      file: {
        name: 'test',
      },
      status: 'encrypted',
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('Encrypted files require a password')).toBeTruthy();
    expect(screen.getByText('Enter Password')).toBeTruthy();
  });
});

describe('isTechnicalError', () => {
  // Java stack traces (vault backend)
  test('detects Java stack trace', () => {
    expect(isTechnicalError('    at com.example.Class.method(File.java:42)')).toBe(true);
  });

  // JavaScript stack traces (browser/TUS client)
  test('detects JavaScript stack trace', () => {
    expect(isTechnicalError('    at Object.func (file.js:10:5)')).toBe(true);
  });

  // Java exception names
  test('detects NullPointerException', () => {
    expect(isTechnicalError('java.lang.NullPointerException: message')).toBe(true);
  });

  test('detects IOException', () => {
    expect(isTechnicalError('IOException: Connection refused')).toBe(true);
  });

  // JavaScript error types
  test('detects TypeError:', () => {
    expect(isTechnicalError("TypeError: Cannot read property 'x' of undefined")).toBe(true);
  });

  // TUS errors
  test('detects TUS unexpected response (from ticket)', () => {
    expect(
      isTechnicalError(
        'tus: unexpected response while creating upload, originated from request (method: POST, url: https://example.com, response code: 400, response text: , request id: n/a)'
      )
    ).toBe(true);
  });

  test('detects TUS failure', () => {
    expect(isTechnicalError('tus: failed to upload chunk')).toBe(true);
  });

  test('detects TUS error', () => {
    expect(isTechnicalError('tus: error during upload')).toBe(true);
  });

  // HTTP response codes in messages
  test('detects response code 400', () => {
    expect(isTechnicalError('Request failed, response code: 400')).toBe(true);
  });

  test('detects response code 500', () => {
    expect(isTechnicalError('Server error, response code: 500')).toBe(true);
  });

  // Edge cases
  test('detects very long messages as technical', () => {
    expect(isTechnicalError('x'.repeat(600))).toBe(true);
  });

  test('detects empty string as technical', () => {
    expect(isTechnicalError('')).toBe(true);
  });

  test('detects whitespace-only as technical', () => {
    expect(isTechnicalError(' '.repeat(3))).toBe(true);
  });

  // User-friendly messages should NOT be detected as technical
  test('allows "Failed AV scan"', () => {
    expect(isTechnicalError('Failed AV scan')).toBe(false);
  });

  test('allows "Incorrect password"', () => {
    expect(isTechnicalError('Incorrect password')).toBe(false);
  });

  test('allows "Document is too large"', () => {
    expect(isTechnicalError('Document is too large')).toBe(false);
  });

  test('allows "File upload rejected"', () => {
    expect(isTechnicalError('File upload rejected')).toBe(false);
  });

  test('allows vault custom message', () => {
    expect(isTechnicalError('You cannot upload password-protected files here')).toBe(false);
  });

  test('allows virus detection message', () => {
    expect(isTechnicalError('Virus detected in file attachment.pdf')).toBe(false);
  });
});

describe('friendlyErrorMessage', () => {
  // Pattern transformations
  test('returns specific message for file extension mismatch', () => {
    expect(friendlyErrorMessage('.txt is application/pdf but has an extension for text/plain')).toBe(
      'File format does not match file extension.'
    );
  });

  // Technical errors → default
  test('returns default message for stack traces', () => {
    expect(friendlyErrorMessage('    at com.availity.Foo.bar(Foo.java:42)')).toBe(DEFAULT_UPLOAD_ERROR);
  });

  test('returns default message for TUS errors', () => {
    expect(friendlyErrorMessage('tus: failed to resume upload')).toBe(DEFAULT_UPLOAD_ERROR);
  });

  test('returns default message for empty-ish strings', () => {
    expect(friendlyErrorMessage(' '.repeat(3))).toBe(DEFAULT_UPLOAD_ERROR);
  });

  // User-friendly messages pass through
  test('preserves "Incorrect password"', () => {
    expect(friendlyErrorMessage('Incorrect password')).toBe('Incorrect password');
  });

  test('preserves "Encrypted files require a password"', () => {
    expect(friendlyErrorMessage('Encrypted files require a password')).toBe('Encrypted files require a password');
  });

  test('preserves "Maximum password attempts reached"', () => {
    expect(friendlyErrorMessage('Maximum password attempts reached')).toBe('Maximum password attempts reached');
  });

  test('preserves "Failed AV scan"', () => {
    expect(friendlyErrorMessage('Failed AV scan')).toBe('Failed AV scan');
  });

  test('preserves "Document is too large"', () => {
    expect(friendlyErrorMessage('Document is too large')).toBe('Document is too large');
  });

  test('preserves "Document type .xyz is not allowed"', () => {
    expect(friendlyErrorMessage('Document type .xyz is not allowed')).toBe('Document type .xyz is not allowed');
  });

  test('preserves vault custom messages', () => {
    expect(friendlyErrorMessage('You cannot upload password-protected files here')).toBe(
      'You cannot upload password-protected files here'
    );
  });

  test('preserves virus detection messages from vault', () => {
    expect(friendlyErrorMessage('Virus detected in file attachment.pdf')).toBe('Virus detected in file attachment.pdf');
  });
});
