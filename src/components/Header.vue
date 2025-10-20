<template>
    <header>
        <select v-model="category" @input="emitSearch">
            <option value="">All</option>
            <option value="generic">Generic</option>
            <option value="flairs">Flairs</option>
            <option value="keyboard-mouse">Keyboard & Mouse</option>
            <option value="touch">Touch</option>
            <option value="xbox">Xbox</option>
            <option value="playstation">PlayStation</option>
            <option value="nintendo-gamecube">Nintendo Gamecube</option>
            <option value="nintendo-wii">Nintendo Wii</option>
            <option value="nintendo-wiiu">Nintendo WiiU</option>
            <option value="nintendo-switch">Nintendo Switch</option>
            <option value="nintendo-switch-2">Nintendo Switch 2</option>
            <option value="steam-deck">Steam Deck</option>
            <option value="steam-controller">Steam Controller</option>
            <option value="playdate">Playdate</option>
        </select>
        <input type="search" placeholder="Search..." v-model="query" @input="emitSearch" />
    </header>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const category = ref<string>('');
const query = ref<string>('');
const debounceTimeout = ref<number | null>(null);

const emit = defineEmits<{
    (e: 'search', category: string, query: string): void;
}>();
function emitSearch() {
    if (debounceTimeout.value) {
        clearTimeout(debounceTimeout.value);
    }
    debounceTimeout.value = window.setTimeout(() => {
        emit('search', category.value, query.value);
    }, 200);
}
</script>

<style scoped>
header {
    border-bottom: 1px solid var(--figma-color-border);
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 15px;
    padding: 15px;

    & input, & select {
		font-family: Inter, system-ui, Helvetica, Arial, sans-serif;
		font-size: 14px;
		height: 35px;
		padding: 0 12px;
		border: 1px solid transparent;
		border-radius: 6px;
		background-color: var(--figma-color-bg-secondary);
		color: var(--figma-color-text);

		&::placeholder {
			color: var(--figma-color-text-secondary);
		}
		&:focus {
			outline: none;
			border-color: var(--figma-color-border-brand-strong);
		}
		&:hover {
			background: var(--figma-color-bg-tertiary);
		}
    }
}
</style>