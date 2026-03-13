import React from 'react';
import { useLocation } from 'react-router-dom';
import { Container } from '../atoms';
import { NavList } from '../molecules';
import Brand from '../atoms/Brand';

interface NavItem {
  href: string;
  text: string;
  external?: boolean;
}

interface NavigationProps {
  brandText?: string;
  items?: NavItem[];
}

const Navigation: React.FC<NavigationProps> = ({ 
  brandText = "Shuffle"
}) => {
  const location = useLocation();
  
  const defaultNavItems: NavItem[] = [
    { href: "/home", text: "Home" },
    { href: "/feed/list/current", text: "Current" },
    { href: "/bookmark/list", text: "Bookmarks" },
    { href: "/live/list", text: "Live Feeds" },
    { href: "/feed/list/all", text: "All" },
    { href: "/shuffle", text: "Shuffle full screen" },
    { href: "/browser/path", text: "Browser" },
    { href: "/infrastructure/list", text: "Infrastructure" },
    { href: "/feed/24", text: "Feed Details"}
  ];

  // Add API link with dynamic URL
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 
                    (window.location.protocol + '//' + window.location.host);
  const apiUrl = backendUrl + '/swagger-ui/5.21.0/index.html';
  
  const navItems = [
    ...defaultNavItems,
    { href: apiUrl, text: "Api", external: true }
  ];

  return (
    <nav>
      <div className="navbar navbar-expand-sm bg-dark navbar-dark">
        <Container fluid>
          <Brand text={brandText} to="/home" />
          <div className="collapse navbar-collapse" id="collapsibleNavbar">
            <NavList items={navItems} currentPath={location.pathname} />
          </div>
        </Container>
      </div>
    </nav>
  );
};

export default Navigation;
