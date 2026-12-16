import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Spaces } from '@availity/mui-spaces';
import { Tab, TabContext, TabList } from '@availity/mui-tabs';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { server } from '@availity/mock/src/lib/server';
import { PageHeader } from './PageHeader';

const mockImage = vi.fn();

vi.mock('react-image', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-image')>()),
  Img: (props: any) => mockImage(props),
}));

const mockFeedback = vi.fn();

vi.mock('@availity/mui-feedback', () => ({
  Feedback: (props: Record<string, unknown>) => {
    mockFeedback(props);
    return <button>Feedback</button>;
  },
  FeedbackAnalytics: {},
}));

describe('PageHeader', () => {
  beforeAll(() => {
    // Start the interception.
    server.listen();
  });

  afterEach(() => {
    // Remove any handlers you may have added
    // in individual tests (runtime handlers).
    server.resetHandlers();
    vi.restoreAllMocks();
    mockFeedback.mockClear();
  });

  // terminate the server
  afterAll(() => server.close());

  test('should render simple page header successfully', () => {
    const { getByText } = render(<PageHeader breadcrumbs={{ active: 'This page' }} headerText="This is the header" />);
    expect(getByText('This is the header')).toBeTruthy();
    expect(getByText('This page')).toBeTruthy();
  });

  test('should render page header with help successfully', () => {
    const { getByText } = render(
      <PageHeader
        breadcrumbs={{ active: 'This page' }}
        headerText="This is the header"
        help={{ url: 'https://www.availity.com' }}
      />
    );
    expect(getByText('This is the header')).toBeTruthy();
    expect(getByText('This page')).toBeTruthy();
    expect(getByText('Need help?').getElementsByTagName('a')[0].getAttribute('href')).toBe('https://www.availity.com');
  });

  test('should render page header with a button successfully', () => {
    const { getByText } = render(
      <PageHeader
        breadcrumbs={{ active: 'This page' }}
        headerText="This is the header"
        buttons={[{ children: 'Button 1', key: 'button1' }]}
      />
    );
    expect(getByText('This is the header')).toBeTruthy();
    expect(getByText('This page')).toBeTruthy();
    expect(getByText('Button 1')).toBeTruthy();
  });

  test('should render page header with a replaced divider successfully', () => {
    const { getByText } = render(
      <TabContext value={1}>
        <PageHeader
          breadcrumbs={{ active: 'This page' }}
          headerText="This is the header"
          divider={
            <TabList>
              <Tab value={1} label="Tab One" />
            </TabList>
          }
        />
      </TabContext>
    );
    expect(getByText('This is the header')).toBeTruthy();
    expect(getByText('This page')).toBeTruthy();
    expect(getByText('Tab One')).toBeTruthy();
  });

  test('should render page header with a logo successfully', async () => {
    const queryClient = new QueryClient();
    const { getByText, container } = render(
      <QueryClientProvider client={queryClient}>
        <Spaces spaceIds={['11', '22', '33']}>
          <PageHeader breadcrumbs={{ active: 'This page' }} headerText="This is the header" logo={{ spaceId: '11' }} />
        </Spaces>
      </QueryClientProvider>
    );
    expect(getByText('This is the header')).toBeTruthy();
    expect(getByText('This page')).toBeTruthy();
    await waitForElementToBeRemoved(container.getElementsByClassName('MuiSkeleton-root')[0]);
    // Ensure the correct src was selected.
    expect(mockImage.mock.calls[0][0].src).toEqual('/spaces/test_logo.png');
  });

  test('should render page header with feedback as boolean', () => {
    render(<PageHeader breadcrumbs={{ active: 'This page' }} headerText="This is the header" feedback />);
    expect(screen.getByText('This is the header')).toBeTruthy();
    expect(screen.getByText('Feedback')).toBeTruthy();
    expect(mockFeedback).toHaveBeenCalledWith(expect.objectContaining({ appName: 'This is the header' }));
    expect(mockFeedback).not.toHaveBeenCalledWith(expect.objectContaining({ additionalAnalytics: expect.anything() }));
  });

  test('should pass additionalAnalytics to Feedback when feedback is an object', () => {
    render(
      <PageHeader
        breadcrumbs={{ active: 'This page' }}
        headerText="Fee Schedules"
        feedback={{ payerId: '123', payerName: 'Aetna' }}
      />
    );
    expect(screen.getByText('Fee Schedules')).toBeTruthy();
    expect(screen.getByText('Feedback')).toBeTruthy();
    expect(mockFeedback).toHaveBeenCalledWith(
      expect.objectContaining({
        appName: 'Fee Schedules',
        additionalAnalytics: { payerId: '123', payerName: 'Aetna' },
      })
    );
  });

  test('should not render feedback button when feedback is false', () => {
    render(<PageHeader breadcrumbs={{ active: 'This page' }} headerText="This is the header" feedback={false} />);
    expect(screen.getByText('This is the header')).toBeTruthy();
    expect(screen.queryByText('Feedback')).toBeNull();
    expect(mockFeedback).not.toHaveBeenCalled();
  });
});
