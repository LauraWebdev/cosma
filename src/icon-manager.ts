import icons from './assets/icons';

export type Icon = {
    name: string;
    icon: string;
    tags?: string[];
}

export type IconsMap = Record<string, Icon[]>;
const iconsMap = icons as IconsMap;

export class IconManager {
    // Search by name or tags
    static searchIcons(queryCategory: string, query: string): Icon[] {
        const results = [];

        const iconsToSearch: IconsMap = {};
        if (queryCategory !== '') {
            iconsToSearch[queryCategory] = iconsMap[queryCategory] || [];
        } else {
            Object.assign(iconsToSearch, iconsMap);
        }

        for (const category in iconsToSearch) {
            for (const iconData of iconsToSearch[category]) {
                if (iconData.name.includes(query) || (iconData.tags && iconData.tags.some(tag => tag.includes(query)))) {
                    results.push(iconData);
                }
            }
        }
        return results;
    }

    // Get icon by exact name
    static getIconByName(name: string): Icon | null {
        for (const category in iconsMap) {
            for (const iconData of iconsMap[category]) {
                if (iconData.name === name) {
                    return iconData;
                }
            }
        }
        return null;
    }

    // List all icons in a category
    static listIconsInCategory(category: string): Icon[] {
        return iconsMap[category] || [];
    }

    // List all icons
    static listAllIcons(): Icon[] {
        const allIcons: Icon[] = [];
        for (const category in iconsMap) {
            allIcons.push(...iconsMap[category]);
        }
        return allIcons;
    }
};