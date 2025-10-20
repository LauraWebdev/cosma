<template>
	<Header @search="search" />
	<IconGrid :icons="icons" />
	<Footer />
</template>

<script lang="ts" setup>
import Header from './components/Header.vue';
import IconGrid from './components/IconGrid.vue';
import Footer from './components/Footer.vue';
import { onMounted, ref } from 'vue';
import { Icon, IconManager } from './icon-manager';

const icons = ref<Icon[]>([]);

onMounted(() => {
	search('', '');
});

function search(category: string, query: string) {
	if(query.trim() === '' && category.trim() !== '') {
		icons.value = IconManager.listIconsInCategory(category);
		return;
	}

	if(query.trim() === '' && category.trim() === '') {
		icons.value = IconManager.listAllIcons();
		return;
	}

	icons.value = IconManager.searchIcons(category, query);
}

/*
function createRectangles(count) {
	parent.postMessage(
		{
			pluginMessage: {
				type: 'CREATE_RECTANGLES',
				count,
			},
		},
		'*',
	)
}
window.onmessage = (event) => {
	const message = event.data.pluginMessage
	if (message.type === 'POST_NODE_COUNT') {
		nodeCount.value = message.count
	}
} */
</script>

<style scoped>
</style>
