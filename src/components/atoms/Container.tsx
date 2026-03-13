import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  fluid?: boolean;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({
  children,
  fluid = false,
  className = ''
}) => {
  const baseClass = fluid ? 'container-fluid' : 'container';
  const classes = [baseClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default Container;
