import React from 'react';
import ListItem from "@components/atoms/ListItem";
import type { LinkItem } from "@types";

const ListShortcuts: React.FC<{ linkItems: LinkItem[] }> = ({ linkItems }) => {
  return (
    <div className="list-group">
      {linkItems.map((linkItem, index) => (
        <ListItem 
          name={linkItem.name} 
          link={linkItem.link} 
          isSelected={linkItem.isSelected || false} 
          key={`${linkItem.name}-${index}`} 
        />
      ))}
    </div>
  );
};

export default ListShortcuts;