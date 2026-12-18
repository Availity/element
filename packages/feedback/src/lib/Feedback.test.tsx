import { render, fireEvent, screen } from '@testing-library/react';
import { Feedback } from './Feedback';

vi.mock('./FeedbackForm', () => ({
  FeedbackForm: (props: Record<string, unknown>) => (
    <div data-testid="feedback-form" data-additional-analytics={JSON.stringify(props.additionalAnalytics)} />
  ),
}));

describe('Feedback', () => {
  test('should render successfully and open popover on click', () => {
    render(<Feedback appName="This App" />);

    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));

    expect(screen.getByText('Tell us what you think about This App')).toBeTruthy();
  });

  test('should pass additionalAnalytics to FeedbackForm when provided', () => {
    render(<Feedback appName="This App" additionalAnalytics={{ payerId: '123', payerName: 'Aetna' }} />);

    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));

    const form = screen.getByTestId('feedback-form');
    expect(JSON.parse(form.dataset.additionalAnalytics || '{}')).toEqual({
      payerId: '123',
      payerName: 'Aetna',
    });
  });

  test('should not pass additionalAnalytics to FeedbackForm when not provided', () => {
    render(<Feedback appName="This App" />);

    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));

    const form = screen.getByTestId('feedback-form');
    expect(form.dataset.additionalAnalytics).toBeUndefined();
  });
});
