import React from 'react';
import { Navigation } from '../organisms';

interface MainLayoutProps {
  children: React.ReactNode;
  brandText?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({ 
  children, 
  brandText = "Shuffle" 
}) => {
  return (
    <>
      <Navigation brandText={brandText} />
      <main>
        {children}
      </main>
    </>
  );
};

export default MainLayout;
