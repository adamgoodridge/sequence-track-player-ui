import React from 'react';
import type { LinkItem } from "@types";
import { IconInGrid } from "@components/atoms";
import "../../style/grid.css";

const IconGrid: React.FC<{ linkItems: LinkItem[] }> = ({ linkItems }) => {
  return (
    <div className="icon-grid">
      {linkItems.map((linkItem, index) => (
        <IconInGrid key={index} linkItem={linkItem} />
      ))}
    </div>
  );
};

export default IconGrid;