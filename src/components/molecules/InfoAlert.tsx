import React from 'react';

interface InfoAlertProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  className?: string;
}

const InfoAlert: React.FC<InfoAlertProps> = ({
  children,
  variant = 'info',
  className = ''
}) => {
  const classes = [`alert alert-${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default InfoAlert;
