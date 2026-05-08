import { render, screen } from '@/lib/test-utils';

describe('Example test', () => {
  it('should pass', () => {
    render(<div>Hello World</div>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });
});
