import { render, fireEvent } from '@testing-library/react';
import { Feedback } from './Feedback';

describe('Feedback', () => {
  test('should render successfully', () => {
    const { getByText } = render(<Feedback appName="This App" />);
    const button = getByText('Feedback');

    expect(button).toBeTruthy();

    fireEvent.click(button);

    expect(getByText('Tell us what you think about This App')).toBeTruthy();
  });

  test('should render successfully with additionalAnalytics', () => {
    const { getByText } = render(
      <Feedback appName="This App" additionalAnalytics={{ payerId: '123', payerName: 'Aetna' }} />
    );
    const button = getByText('Feedback');

    expect(button).toBeTruthy();

    fireEvent.click(button);

    expect(getByText('Tell us what you think about This App')).toBeTruthy();
  });

  test('should render successfully without additionalAnalytics', () => {
    const { getByText } = render(<Feedback appName="This App" />);
    const button = getByText('Feedback');

    expect(button).toBeTruthy();

    fireEvent.click(button);

    expect(getByText('Tell us what you think about This App')).toBeTruthy();
  });
});
