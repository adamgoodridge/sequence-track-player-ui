import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { LinkItem } from '@types';
import { baseLogoUrl, defaultLogoUrl } from '../../enviroment';
import '../../style/grid.css';

const IconInGrid: React.FC<{ linkItem: LinkItem }> = ({
  linkItem
}) => {
  // as we don't want to rerender on when it resizes
  const cellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resizeAction = () => {
      const windowWidth = window.innerWidth;
      const cellWidth = Math.floor(windowWidth / 3);
      
      if (cellRef.current) {
        cellRef.current.style.maxWidth = `${cellWidth}px`;
      }
    };

    // Set initial size
    resizeAction();

    // Add resize listener
    window.addEventListener('resize', resizeAction);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener('resize', resizeAction);
    };
  }, []);

  const imageSrc = linkItem.logoPath
    ? `${baseLogoUrl}${linkItem.logoPath}`
    : defaultLogoUrl;
  
  return (
    <div className="cust-cell" ref={cellRef}>
      <Link to={linkItem.link}>
        <img 
          src={imageSrc} 
          alt={linkItem.name}
        />
        <h4>
          {linkItem.name}
        </h4>
      </Link>
    </div>
  );
};

export default IconInGrid;
