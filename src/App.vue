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
let searchToken = 0;

onMounted(() => {
	// Defer heavy icon data loading until after initial paint
	requestAnimationFrame(() => {
		void search('', '');
	});
});

async function search(category: string, query: string) {
	const currentToken = ++searchToken;
	const cat = category.trim();
	const q = query.trim();

	if(q === '' && cat !== '') {
		const list = await IconManager.listIconsInCategory(cat);
		if (currentToken === searchToken) icons.value = list;
		return;
	}

	if(q === '' && cat === '') {
		const list = await IconManager.listAllIcons();
		if (currentToken === searchToken) icons.value = list;
		return;
	}

	const results = await IconManager.searchIcons(cat, q);
	if (currentToken === searchToken) icons.value = results;
}
</script>

<style scoped>
</style>
