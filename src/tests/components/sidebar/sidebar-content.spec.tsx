import { SidebarContent } from '@/components/sidebar/sidebar-content';
import { render, screen } from '@/lib/test-utils';
import userEvent from '@testing-library/user-event';

const pushMock = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

const makeSut = () => {
  return render(<SidebarContent />);
};

describe('SidebarContent', () => {
  const user = userEvent.setup();

  it('should render a new prompt button', () => {
    makeSut();

    expect(screen.getByRole('complementary')).toBeVisible();
    expect(screen.getByRole('button', { name: 'New prompt' })).toBeVisible();
  });

  describe('Colapse/Expand', () => {
    it('should iniitialize with the sidebar expanded and show the button minimized', () => {
      makeSut();

      const aside = screen.getByRole('complementary');
      expect(aside).toBeVisible();

      const collapseButton = screen.getByRole('button', {
        name: 'Collapse sidebar',
      });
      expect(collapseButton).toBeVisible();

      const expandButton = screen.queryByRole('button', {
        name: 'Expand sidebar',
      });
      expect(expandButton).not.toBeInTheDocument();
    });

    it('should collapse the sidebar when the collapse button is clicked and show the expand button', async () => {
      makeSut();

      const collapseButton = screen.getByRole('button', {
        name: 'Collapse sidebar',
      });

      await user.click(collapseButton);

      const expandButton = screen.queryByRole('button', {
        name: 'Expand sidebar',
      });
      expect(expandButton).toBeInTheDocument();
      expect(collapseButton).not.toBeInTheDocument();
    });
  });

  describe('New prompt button', () => {
    it('should navigate to the new prompt page when the button is clicked', async () => {
      makeSut();

      const newButton = screen.getByRole('button', { name: 'New prompt' });

      await user.click(newButton);

      expect(pushMock).toHaveBeenCalledWith('/new');
    });
  });
});
