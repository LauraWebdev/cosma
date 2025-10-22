import { Icon, IconManager } from "./icon-manager";

export default function () {
	figma.showUI(__html__, { width: 440, height: 680, themeColors: true });

	function importIcon(iconName: string) {
		const icon: Icon|null = IconManager.getIconByName(iconName);
		if (icon) {
			const svg = figma.createNodeFromSvg(icon.icon);
			svg.name = icon.name;
			figma.currentPage.appendChild(svg);
			figma.viewport.scrollAndZoomIntoView([svg]);
		}
	}

	figma.ui.onmessage = (message) => {
		if (message.type === 'IMPORT_ICON') {
			importIcon(message.iconName);
		}
	};
}
