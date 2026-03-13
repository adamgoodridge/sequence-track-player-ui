import React from 'react';
import { Link } from 'react-router-dom';

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
  external?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({
  to,
  children,
  isActive = false,
  className = '',
  external = false
}) => {
  const baseClasses = 'nav-link';
  const activeClass = isActive ? 'active' : '';
  const classes = [baseClasses, activeClass, className]
    .filter(Boolean)
    .join(' ');

  if (external) {
    return (
      <a
        href={to}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  );
};

export default NavLink;
