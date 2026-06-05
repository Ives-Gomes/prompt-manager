import {
  SidebarContent,
  SidebarContentProps,
} from '@/components/sidebar/sidebar-content';
import { render, screen } from '@/lib/test-utils';
import userEvent from '@testing-library/user-event';

const pushMock = jest.fn();
let mockSearchParams = new URLSearchParams();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
  useSearchParams: () => mockSearchParams,
}));

const initialPrompts = [
  {
    id: '1',
    title: 'Prompt 1',
    content: 'Content of prompt 1',
  },
];

const makeSut = (
  { prompts = initialPrompts }: SidebarContentProps = {} as SidebarContentProps
) => {
  return render(<SidebarContent prompts={prompts} />);
};

describe('SidebarContent', () => {
  const user = userEvent.setup();

  describe('Base', () => {
    it('should render a new prompt button', () => {
      makeSut();

      expect(screen.getByRole('complementary')).toBeVisible();
      expect(screen.getByRole('button', { name: 'New prompt' })).toBeVisible();
    });

    it('should render the prompts list', () => {
      makeSut();

      expect(screen.getByText(initialPrompts[0].title)).toBeInTheDocument();
      expect(screen.getAllByRole('paragraph')).toHaveLength(
        initialPrompts.length
      );
    });

    it('should update the search input when the user types', async () => {
      makeSut();

      const searchInput = screen.getByPlaceholderText('Search prompts...');

      await user.type(searchInput, 'Prompt 1');

      expect(searchInput).toHaveValue('Prompt 1');
    });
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

    it('should show the create new prompt button when the sidebar is collapsed', async () => {
      makeSut();

      const collapseButton = screen.getByRole('button', {
        name: 'Collapse sidebar',
      });

      await user.click(collapseButton);

      const newButton = screen.getByRole('button', { name: 'New prompt' });
      expect(newButton).toBeVisible();
    });

    it('should not show the prompt list when the sidebar is collapsed', async () => {
      makeSut();

      const collapseButton = screen.getByRole('button', {
        name: 'Collapse sidebar',
      });

      await user.click(collapseButton);

      const nav = screen.queryByRole('navigation', { name: 'Prompts list' });
      expect(nav).not.toBeInTheDocument();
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

  describe('Search input', () => {
    it('should navigate with coded URL when the user types and clears in the search input', async () => {
      makeSut();

      const searchInput = screen.getByPlaceholderText('Search prompts...');

      await user.type(searchInput, 'Prompt 1');

      expect(pushMock).toHaveBeenCalled();

      const lastCall = pushMock.mock.calls.at(-1);
      expect(lastCall?.[0]).toBe('/?q=Prompt%201');

      await user.clear(searchInput);
      const lastClearCall = pushMock.mock.calls.at(-1);
      expect(lastClearCall?.[0]).toBe('/');
    });

    it('should initialize with the query from the URL', () => {
      const query = 'initial query';
      const searchParam = new URLSearchParams(`q=${query}`);
      mockSearchParams = searchParam;

      makeSut();

      const searchInput = screen.getByPlaceholderText('Search prompts...');

      expect(searchInput).toHaveValue(query);
    });
  });
});
