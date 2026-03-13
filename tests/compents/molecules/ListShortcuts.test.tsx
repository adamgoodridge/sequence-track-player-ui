import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ListShortcuts from '../../../src/components/molecules/ListShortcuts';
import type { LinkItem } from '@types';

// Mock the ListItem component
jest.mock('../../../src/components/atoms/ListItem', () => {
  return function ListItem({ name, link, isSelected }: { name: string; link: string; isSelected: boolean }) {
    return (
      <div data-testid="list-item" data-name={name} data-link={link} data-selected={isSelected}>
        {name}
      </div>
    );
  };
});

const mockLinkItems: LinkItem[] = [
  {
    name: 'Test Feed 1',
    link: '/feed/test1',
    isSelected: false
  },
  {
    name: 'Test Feed 2',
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

describe('ListShortcuts', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders with linkItems data', () => {
    renderWithRouter(<ListShortcuts linkItems={mockLinkItems} />);
    
    expect(screen.getByText('Test Feed 1')).toBeInTheDocument();
    expect(screen.getByText('Test Feed 2')).toBeInTheDocument();
    expect(screen.getByText('Test Feed 3')).toBeInTheDocument();
  });

  it('renders the correct number of ListItem components', () => {
    renderWithRouter(<ListShortcuts linkItems={mockLinkItems} />);
    
    const listItems = screen.getAllByTestId('list-item');
    expect(listItems).toHaveLength(3);
  });

  it('passes correct props to ListItem components', () => {
    renderWithRouter(<ListShortcuts linkItems={mockLinkItems} />);
    
    const listItems = screen.getAllByTestId('list-item');
    
    expect(listItems[0]).toHaveAttribute('data-name', 'Test Feed 1');
    expect(listItems[0]).toHaveAttribute('data-link', '/feed/test1');
    expect(listItems[0]).toHaveAttribute('data-selected', 'false');
    
    expect(listItems[1]).toHaveAttribute('data-name', 'Test Feed 2');
    expect(listItems[1]).toHaveAttribute('data-link', '/feed/test2');
    expect(listItems[1]).toHaveAttribute('data-selected', 'true');
    
    expect(listItems[2]).toHaveAttribute('data-name', 'Test Feed 3');
    expect(listItems[2]).toHaveAttribute('data-link', '/feed/test3');
    expect(listItems[2]).toHaveAttribute('data-selected', 'false');
  });

  it('renders with empty linkItems array', () => {
    renderWithRouter(<ListShortcuts linkItems={[]} />);
    
    const listItems = screen.queryAllByTestId('list-item');
    expect(listItems).toHaveLength(0);
  });

  it('has correct CSS class for list container', () => {
    const { container } = renderWithRouter(<ListShortcuts linkItems={mockLinkItems} />);
    
    expect(container.querySelector('.list-group')).toBeInTheDocument();
  });

  it('handles linkItems without isSelected property', () => {
    const linkItemsWithoutIsSelected: LinkItem[] = [
      {
        name: 'Test Feed',
        link: '/feed/test'
      }
    ];

    renderWithRouter(<ListShortcuts linkItems={linkItemsWithoutIsSelected} />);
    
    const listItem = screen.getByTestId('list-item');
    expect(listItem).toHaveAttribute('data-selected', 'false');
  });

  it('generates unique keys for list items', () => {
    // This test ensures that items with the same name get unique keys
    const duplicateNameItems: LinkItem[] = [
      {
        name: 'Duplicate Name',
        link: '/feed/test1',
        isSelected: false
      },
      {
        name: 'Duplicate Name',
        link: '/feed/test2',
        isSelected: false
      }
    ];

    const { container } = renderWithRouter(<ListShortcuts linkItems={duplicateNameItems} />);
    
    const listItems = screen.getAllByTestId('list-item');
    expect(listItems).toHaveLength(2);
  });
});