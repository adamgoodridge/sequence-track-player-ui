import React from 'react';
import { Navigation } from './components';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Navigation />
      <main>
        {children}
      </main>
    </>
  );
};

export default Layout;
