import { render, act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { server } from '@availity/mock/src/lib/server';
import { FeedbackForm } from './FeedbackForm';

const handleClose = vi.fn();
const setLoading = vi.fn();
const setSent = vi.fn();

const renderFeedbackForm = (props: { additionalAnalytics?: Record<string, string | number | boolean> } = {}) => {
  const analytics = { info: vi.fn().mockResolvedValue(undefined) };
  const result = render(
    <FeedbackForm
      appName="This App"
      analytics={analytics}
      handleClose={handleClose}
      loading={false}
      sent={false}
      setLoading={setLoading}
      setSent={setSent}
      {...props}
    />
  );
  return { ...result, analytics };
};

describe('FeedbackForm', () => {
  beforeAll(() => server.listen());
  afterEach(() => {
    server.resetHandlers();
    vi.restoreAllMocks();
  });
  afterAll(() => server.close());

  test('should render Send Feedback button disabled', async () => {
    renderFeedbackForm();
    await act(async () => {});

    expect(screen.getByRole('button', { name: 'Send Feedback' })).toBeDisabled();
  });

  test('should not render Send Feedback button disabled if smile is selected', async () => {
    const user = userEvent.setup();
    renderFeedbackForm();

    await user.click(screen.getByRole('button', { name: 'smile' }));

    expect(screen.getByRole('button', { name: 'Send Feedback' })).not.toBeDisabled();
  });

  test('should include additionalData in analytics.info when additionalAnalytics is provided', async () => {
    const user = userEvent.setup();
    const { analytics } = renderFeedbackForm({
      additionalAnalytics: { payerId: '123', payerName: 'Aetna' },
    });

    await user.click(screen.getByRole('button', { name: 'smile' }));
    await user.type(screen.getByRole('textbox'), 'Great tool!');
    await user.click(screen.getByRole('button', { name: 'Send Feedback' }));

    await waitFor(() => {
      expect(analytics.info).toHaveBeenCalledTimes(1);
    });

    const callArgs = analytics.info.mock.calls[0][0];
    expect(callArgs).toHaveProperty('additionalData');
    expect(callArgs.additionalData).toEqual({ payerId: '123', payerName: 'Aetna' });
    expect(callArgs.surveyId).toBe('This_App_Smile_Survey');
    expect(callArgs.smile).toBe('icon-smile');
  });

  test('should not include additionalData in analytics.info when additionalAnalytics is not provided', async () => {
    const user = userEvent.setup();
    const { analytics } = renderFeedbackForm();

    await user.click(screen.getByRole('button', { name: 'smile' }));
    await user.type(screen.getByRole('textbox'), 'Great tool!');
    await user.click(screen.getByRole('button', { name: 'Send Feedback' }));

    await waitFor(() => {
      expect(analytics.info).toHaveBeenCalledTimes(1);
    });

    const callArgs = analytics.info.mock.calls[0][0];
    expect(callArgs).not.toHaveProperty('additionalData');
    expect(callArgs.surveyId).toBe('This_App_Smile_Survey');
    expect(callArgs.smile).toBe('icon-smile');
  });
});
