<template>
    <main>
        <button
            v-for="icon in icons"
            :key="icon.name"
            v-html="icon.icon"
            @click="importIcon(icon.name)"
        >
        </button>
    </main>
</template>

<script lang="ts" setup>
import { Icon } from '../icon-manager';


defineProps<{
    icons: Array<Icon>;
}>();

function importIcon(iconName: string) {
	parent.postMessage({
        pluginMessage: {
            type: 'IMPORT_ICON',
            iconName: iconName,
        },
    }, '*',);
}
</script>

<style scoped>
main {
    padding: 15px;
    overflow-y: auto;
    display: flex;
    gap: 5px;
    flex-wrap: wrap;

    & button {
		background-color: var(--figma-color-bg-secondary);
		color: var(--figma-color-text);
        width: 48px;
        height: 48px;
        border-radius: 5px;
        display: flex;
        justify-content: center;
        align-items: center;

        & svg {
            width: 32px;
            height: 32px;
        }
    }
}
</style>