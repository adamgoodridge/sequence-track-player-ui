import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'light' | 'dark';
  text?: string;
  description?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  variant = 'primary',
  text = 'Loading...',  
  description = ''
}) => {
  const sizeClass = size !== 'md' ? `spinner-border-${size}` : '';
  const classes = ['spinner-border', `text-${variant}`, sizeClass]
    .filter(Boolean)
    .join(' ');

  return (
    <>
    <div className="d-flex justify-content-center align-items-center">
      <div className={classes} role="status">
        <span className="visually-hidden">{text}</span>
      </div>
      {text && <span className="ms-2">{text}</span>}
    </div>
    {description && <p className="text-center mt-2">{description}</p>}
    </>
  );
};

export default LoadingSpinner;
