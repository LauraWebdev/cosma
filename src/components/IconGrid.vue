<template>
    <main>
        <div class="icons">
            <button
                v-for="icon in icons"
                :key="icon.name"
                @click="importIcon(icon.name)"
            >
                <img :src="svgToDataUrl(icon.icon)" alt="" />
            </button>
        </div>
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

function svgToDataUrl(svg: string): string {
  // Ensure proper encoding; base64 is most robust for arbitrary SVG content
  const encoded = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${encoded}`;
}
</script>

<style scoped>
main {
    padding: 15px;
    overflow-y: scroll;

    & .icons {
        display: grid;
        grid-template-columns: repeat(auto-fill, 64px);
        gap: 5px;
        justify-content: center;
        align-items: flex-start;

        & button {
            background-color: var(--figma-color-bg-secondary);
            border: 1px solid var(--figma-color-border);
            color: var(--figma-color-text);
            width: 64px;
            height: 64px;
            border-radius: 5px;
            display: flex;
            justify-content: center;
            align-items: center;

            & img {
                width: 48px;
                height: 48px;
                max-width: 100%;
                max-height: 100%;
                display: block;
            }
            &:hover {
                background-color: var(--figma-color-bg-secondary-hover);
            }
            &:active {
                background-color: var(--figma-color-bg-secondary-active);
            }
            &:focus {
                outline: none;
                box-shadow: 0 0 0 2px var(--figma-color-bg-secondary-active);
            }
        }
    }
}
</style>