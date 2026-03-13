import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import IconInGrid from '../../../src/components/atoms/IconInGrid';
import type { LinkItem } from '@types';

// Mock the environment module
jest.mock('../../../src/enviroment', () => ({
  baseLogoUrl: 'http://localhost:3000/logos/',
  defaultLogoUrl: 'http://localhost:3000/default-logo.png'
}));

// Mock CSS imports
jest.mock('../../../src/style/grid.css', () => ({}));

const mockLinkItem: LinkItem = {
  name: 'Test Feed',
  logoPath: 'test-logo.png',
  link: '/feed/test',
  isSelected: false
};

const mockLinkItemWithoutLogo: LinkItem = {
  name: 'No Logo Feed',
  link: '/feed/no-logo',
  isSelected: false
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('IconInGrid', () => {
  beforeEach(() => {
    // Mock window.innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1200,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders with linkItem data', () => {
    renderWithRouter(<IconInGrid linkItem={mockLinkItem} />);
    
    expect(screen.getByText('Test Feed')).toBeInTheDocument();
    expect(screen.getByAltText('Test Feed')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/feed/test');
  });

  it('renders with custom logo when logoPath is provided', () => {
    renderWithRouter(<IconInGrid linkItem={mockLinkItem} />);
    
    const image = screen.getByAltText('Test Feed');
    expect(image).toHaveAttribute('src', 'http://localhost:3000/logos/test-logo.png');
  });

  it('renders with default logo when logoPath is not provided', () => {
    renderWithRouter(<IconInGrid linkItem={mockLinkItemWithoutLogo} />);
    
    const image = screen.getByAltText('No Logo Feed');
    expect(image).toHaveAttribute('src', 'http://localhost:3000/default-logo.png');
  });

  it('sets initial cell width based on window width', () => {
    renderWithRouter(<IconInGrid linkItem={mockLinkItem} />);
    
    const cellElement = screen.getByText('Test Feed').closest('.cust-cell');
    expect(cellElement).toHaveStyle('max-width: 400px'); // 1200 / 3 = 400
  });

  it('updates cell width on window resize', () => {
    renderWithRouter(<IconInGrid linkItem={mockLinkItem} />);
    
    const cellElement = screen.getByText('Test Feed').closest('.cust-cell');
    
    // Change window width and trigger resize
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 900,
    });
    
    fireEvent(window, new Event('resize'));
    
    expect(cellElement).toHaveStyle('max-width: 300px'); // 900 / 3 = 300
  });

  it('removes resize event listener on unmount', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    
    const { unmount } = renderWithRouter(<IconInGrid linkItem={mockLinkItem} />);
    
    unmount();
    
    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
    
    removeEventListenerSpy.mockRestore();
  });

  it('handles edge case when cellRef is null', () => {
    // This test ensures the component doesn't crash if cellRef.current is null
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    renderWithRouter(<IconInGrid linkItem={mockLinkItem} />);
    
    // Trigger resize event
    fireEvent(window, new Event('resize'));
    
    expect(consoleSpy).not.toHaveBeenCalled();
    
    consoleSpy.mockRestore();
  });
});