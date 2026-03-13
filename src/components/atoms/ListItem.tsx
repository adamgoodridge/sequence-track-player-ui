import type { LinkItem } from "@types";

const ListItem: React.FC<LinkItem> = ({ name, link, isSelected }) => {
    return (
        <a href={link} className={`list-group-item list-group-item-action${isSelected ? ' active' : ''}`}
             style={{ paddingTop: '3px' }}>{name}</a>
    );
};

export default ListItem;