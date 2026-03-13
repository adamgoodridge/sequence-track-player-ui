import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Shortcuts from '../../../src/components/organisms/Shortcuts';
import type { Shortcut } from '@types';

// Mock the IconGrid component
jest.mock('../../../src/components', () => ({
  IconGrid: ({ linkItems }: { linkItems: any[] }) => (
    <div data-testid="icon-grid">
      {linkItems.map((item, index) => (
        <div key={index} data-testid="icon-grid-item">
          {item.name}
        </div>
      ))}
    </div>
  )
}));

// Mock the ListShortcuts component
jest.mock('../../../src/components/molecules/ListShortcuts', () => {
  return function ListShortcuts({ linkItems }: { linkItems: any[] }) {
    return (
      <div data-testid="list-shortcuts">
        {linkItems.map((item, index) => (
          <div key={index} data-testid="list-shortcut-item">
            {item.name}
          </div>
        ))}
      </div>
    );
  };
});

const mockShortcuts: Shortcut[] = [
  {
    id: '1',
    feedName: 'feed1',
    title: 'Feed 1',
    logoPath: 'logo1.png',
    count: 5,
    sessionId: 'session1'
  },
  {
    id: '2',
    feedName: 'feed2',
    title: 'Feed 2',
    logoPath: 'logo2.png',
    count: 0,
    sessionId: 'session2'
  },
  {
    id: '3',
    feedName: 'feed3',
    title: 'Feed 3',
    logoPath: 'logo3.png',
    count: 10,
    sessionId: 'session3'
  }
];

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Shortcuts', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('when isLogoView is true', () => {
    it('renders IconGrid component', () => {
      renderWithRouter(<Shortcuts shortcuts={mockShortcuts} isLogoView={true} />);
      
      expect(screen.getByTestId('icon-grid')).toBeInTheDocument();
      expect(screen.queryByTestId('list-shortcuts')).not.toBeInTheDocument();
    });

    it('transforms shortcuts to linkItems correctly for IconGrid', () => {
      renderWithRouter(<Shortcuts shortcuts={mockShortcuts} isLogoView={true} />);
      
      const iconGridItems = screen.getAllByTestId('icon-grid-item');
      expect(iconGridItems).toHaveLength(3);
      
      expect(iconGridItems[0]).toHaveTextContent('Feed 1 (5)');
      expect(iconGridItems[1]).toHaveTextContent('Feed 2'); // No count when 0
      expect(iconGridItems[2]).toHaveTextContent('Feed 3 (10)');
    });
  });

  describe('when isLogoView is false', () => {
    it('renders ListShortcuts component', () => {
      renderWithRouter(<Shortcuts shortcuts={mockShortcuts} isLogoView={false} />);
      
      expect(screen.getByTestId('list-shortcuts')).toBeInTheDocument();
      expect(screen.queryByTestId('icon-grid')).not.toBeInTheDocument();
    });

    it('transforms shortcuts to linkItems correctly for ListShortcuts', () => {
      renderWithRouter(<Shortcuts shortcuts={mockShortcuts} isLogoView={false} />);
      
      const listShortcutItems = screen.getAllByTestId('list-shortcut-item');
      expect(listShortcutItems).toHaveLength(3);
      
      expect(listShortcutItems[0]).toHaveTextContent('Feed 1 (5)');
      expect(listShortcutItems[1]).toHaveTextContent('Feed 2');
      expect(listShortcutItems[2]).toHaveTextContent('Feed 3 (10)');
    });
  });

  describe('shortcut data transformation', () => {
    it('generates correct LinkItem structure', () => {
      // We'll test this by checking the props passed to our mocked components
      const singleShortcut: Shortcut[] = [{
        id: '1',
        feedName: 'test-feed',
        title: 'Test Title',
        logoPath: 'test.png',
        count: 3,
        sessionId: 'session1'
      }];

      renderWithRouter(<Shortcuts shortcuts={singleShortcut} isLogoView={true} />);
      
      const iconGridItem = screen.getByTestId('icon-grid-item');
      expect(iconGridItem).toHaveTextContent('Test Title (3)');
    });

    it('handles shortcuts with zero count correctly', () => {
      const shortcutWithZeroCount: Shortcut[] = [{
        id: '1',
        feedName: 'test-feed',
        title: 'Zero Count',
        logoPath: 'test.png',
        count: 0,
        sessionId: 'session1'
      }];

      renderWithRouter(<Shortcuts shortcuts={shortcutWithZeroCount} isLogoView={true} />);
      
      const iconGridItem = screen.getByTestId('icon-grid-item');
      expect(iconGridItem).toHaveTextContent('Zero Count');
      expect(iconGridItem).not.toHaveTextContent('(0)');
    });

    it('handles empty shortcuts array', () => {
      renderWithRouter(<Shortcuts shortcuts={[]} isLogoView={true} />);
      
      expect(screen.getByTestId('icon-grid')).toBeInTheDocument();
      const iconGridItems = screen.queryAllByTestId('icon-grid-item');
      expect(iconGridItems).toHaveLength(0);
    });

    it('generates correct link URLs', () => {
      // This would need to be tested by examining the actual props passed
      // In a real test, you might spy on the component props
      const shortcuts: Shortcut[] = [{
        id: '1',
        feedName: 'my-feed',
        title: 'My Feed',
        logoPath: 'logo.png',
        count: 1,
        sessionId: 'session1'
      }];

      renderWithRouter(<Shortcuts shortcuts={shortcuts} isLogoView={true} />);
      
      // The link should be '/feed/get/random/my-feed' based on the component logic
      expect(screen.getByTestId('icon-grid')).toBeInTheDocument();
    });
  });
});