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

	/*
	figma.ui.onmessage = (message) => {
		if (message.type === 'CREATE_RECTANGLES') {
			let i = 0

			let rectangles = []
			while (i < message.count) {
				const rect = figma.createRectangle()
				rect.x = i * 150
				rect.y = 0
				rect.resize(100, 100)
				rect.fills = [{ type: 'SOLID', color: { r: Math.random(), g: Math.random(), b: Math.random() } }] // Random color
				rectangles.push(rect)

				i++
			}

			figma.viewport.scrollAndZoomIntoView(rectangles)
		}
	}

	function postNodeCount() {
		const nodeCount = figma.currentPage.selection.length

		figma.ui.postMessage({
			type: 'POST_NODE_COUNT',
			count: nodeCount,
		})
	}

	figma.on('selectionchange', postNodeCount) */
}
