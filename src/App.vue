<template>
	<Header @search="search" />
	<IconGrid :icons="icons" @selectIcon="selectIcon" />
	<Footer />

    <IconDialog
        :icon="selectedIcon"
        v-if="selectedIcon"
        ref="iconDialog"
    />
</template>

<script lang="ts" setup>
import Header from './components/Header.vue';
import IconGrid from './components/IconGrid.vue';
import Footer from './components/Footer.vue';
import { onMounted, ref } from 'vue';
import { Icon, IconManager } from './icon-manager';
import IconDialog from "./components/IconDialog.vue";

const icons = ref<Icon[]>([]);
const selectedIcon = ref<Icon | null>(null);
const iconDialog = ref<typeof IconDialog | null>(null);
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

function selectIcon(icon: Icon) {
    selectedIcon.value = icon;
    iconDialog.value?.show();
}
</script>

<style scoped>
</style>
