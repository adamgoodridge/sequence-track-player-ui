import React from 'react';
import { NavLink } from '../atoms';

interface NavItem {
  href: string;
  text: string;
  external?: boolean;
}

interface NavListProps {
  items: NavItem[];
  currentPath: string;
}

const NavList: React.FC<NavListProps> = ({ items, currentPath }) => {
  return (
    <ul className="navbar-nav">
      {items.map((item, index) => (
        <li key={index} className="nav-item">
          <NavLink
            to={item.href}
            isActive={currentPath === item.href}
            external={item.external}
          >
            {item.text}
          </NavLink>
        </li>
      ))}
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
        <span className="navbar-toggler-icon"></span>
      </button>
    </ul>
  );
};

export default NavList;
