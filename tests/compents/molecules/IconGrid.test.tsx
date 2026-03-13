import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import IconGrid from '../../../src/components/molecules/IconGird';
import type { LinkItem } from '@types';

// Mock the IconInGrid component
jest.mock('../../../src/components/atoms', () => ({
  ...jest.requireActual('../../../src/components/atoms'),
  IconInGrid: ({ linkItem }: { linkItem: LinkItem }) => (
    <div data-testid="icon-in-grid" data-name={linkItem.name}>
      {linkItem.name}
    </div>
  )
}));

// Mock CSS imports
jest.mock('../../../src/style/grid.css', () => ({}));

const mockLinkItems: LinkItem[] = [
  {
    name: 'Test Feed 1',
    logoPath: 'logo1.png',
    link: '/feed/test1',
    isSelected: false
  },
  {
    name: 'Test Feed 2',
    logoPath: 'logo2.png',
    link: '/feed/test2',
    isSelected: true
  },
  {
    name: 'Test Feed 3',
    link: '/feed/test3',
    isSelected: false
  }
];

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('IconGrid', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders with linkItems data', () => {
    renderWithRouter(<IconGrid linkItems={mockLinkItems} />);
    
    expect(screen.getByText('Test Feed 1')).toBeInTheDocument();
    expect(screen.getByText('Test Feed 2')).toBeInTheDocument();
    expect(screen.getByText('Test Feed 3')).toBeInTheDocument();
  });

  it('renders the correct number of IconInGrid components', () => {
    renderWithRouter(<IconGrid linkItems={mockLinkItems} />);
    
    const iconComponents = screen.getAllByTestId('icon-in-grid');
    expect(iconComponents).toHaveLength(3);
  });

  it('passes correct linkItem props to IconInGrid components', () => {
    renderWithRouter(<IconGrid linkItems={mockLinkItems} />);
    
    expect(screen.getByTestId('icon-in-grid')).toHaveAttribute('data-name', 'Test Feed 1');
    expect(screen.getAllByTestId('icon-in-grid')[1]).toHaveAttribute('data-name', 'Test Feed 2');
    expect(screen.getAllByTestId('icon-in-grid')[2]).toHaveAttribute('data-name', 'Test Feed 3');
  });

  it('renders with empty linkItems array', () => {
    renderWithRouter(<IconGrid linkItems={[]} />);
    
    const iconComponents = screen.queryAllByTestId('icon-in-grid');
    expect(iconComponents).toHaveLength(0);
  });

  it('has correct CSS class', () => {
    const { container } = renderWithRouter(<IconGrid linkItems={mockLinkItems} />);
    
    expect(container.querySelector('.icon-grid')).toBeInTheDocument();
  });
});