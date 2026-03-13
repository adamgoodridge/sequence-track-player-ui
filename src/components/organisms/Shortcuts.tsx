import type { LinkItem, Shortcut } from "@types";
import { IconGrid } from "..";
import ListShortcuts from "@components/molecules/ListShortcuts";

const Shortcuts: React.FC<{ shortcuts: Shortcut[], isLogoView: boolean }> = ({ shortcuts, isLogoView }) => {
    let links : LinkItem[] = shortcuts.map((shortcut) => ({
        name: `${shortcut.title}${shortcut.count > 0 ? ` (${shortcut.count})` : ''}`,
        link: `/feed/get/random/${shortcut.feedName}`,
        isSelected: false
    }));

    return isLogoView ? (
        <IconGrid linkItems={links} />
    ) : (
        <ListShortcuts linkItems={links} />
    );
};

export default Shortcuts;