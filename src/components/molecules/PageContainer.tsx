import React from 'react';
import { Container } from '../atoms';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  marginTop?: boolean;
}

const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className = '',
  marginTop = true
}) => {
  const mtClass = marginTop ? 'mt-4' : '';
  const classes = [mtClass, className].filter(Boolean).join(' ');

  return (
    <Container className={classes}>
      {children}
    </Container>
  );
};

export default PageContainer;
