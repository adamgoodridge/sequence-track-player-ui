import React from 'react';
import { Link } from 'react-router-dom';

interface BrandProps {
  text: string;
  to?: string;
  className?: string;
}

const Brand: React.FC<BrandProps> = ({
  text,
  to = '/',
  className = ''
}) => {
  const classes = ['navbar-brand', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Link className={classes} to={to}>
      {text}
    </Link>
  );
};

export default Brand;
