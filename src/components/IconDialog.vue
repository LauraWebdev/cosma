<template>
    <dialog
        ref="dialog"
        @click="onDialogClick"
    >
        <div class="content">
            <button class="close" @click="close">&times;</button>

            <header>
                <div class="icon-preview" v-html="icon.icon"></div>
                <h1>{{ icon.name }}</h1>
            </header>
            <div class="tags">
                <span v-for="tag in icon.tags" :key="tag">{{ tag }}</span>
            </div>
            <div class="actions">
                <button class="primary" @click="importIcon(icon.name)">Import</button>
                <button @click="copyIcon(icon.icon)">{{ copyIconButtonLabel }}</button>
            </div>
        </div>
    </dialog>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import {Icon} from "../icon-manager.ts";
import {copyToClipboard} from "../copy-to-clipboard.ts";

const dialog = ref<HTMLDialogElement | null>(null);
const copyIconButtonLabel = ref<string>('Copy SVG');

defineProps<{
    icon: Icon;
}>();

defineExpose({
    show,
    close,
});

function show() {
    dialog.value?.showModal();
}

function close() {
    dialog.value?.close();
}

function onDialogClick(event: MouseEvent) {
    if (event.target === dialog.value) {
        close();
    }
}

function importIcon(iconName: string) {
    parent.postMessage({
        pluginMessage: {
            type: 'IMPORT_ICON',
            iconName: iconName,
        },
    }, '*');
    close();
}

function copyIcon(svg: string) {
    copyToClipboard(svg);

    copyIconButtonLabel.value = '✓';
    setTimeout(() => {
        copyIconButtonLabel.value = 'Copy SVG';
    }, 2000);
}
</script>

<style scoped>
dialog {
    padding: 0;
    max-width: 100%;
    max-height: 80%;
    width: calc(100vw - 60px);
    border: 0;
    border-radius: 8px;
    background-color: var(--figma-color-bg);
    color: var(--figma-color-text);
    border: 1px solid var(--figma-color-border);

    &::backdrop {
        background-color: rgba(0, 0, 0, 0.5);
    }

    & .content {
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        position: relative;

        & .close {
            position: absolute;
            top: 10px;
            right: 10px;
            background: none;
            border: none;
            color: var(--figma-color-text);
            font-size: 1.5em;
            cursor: pointer;
            width: 24px;
            height: 24px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 4px;

            &:hover {
                color: var(--figma-color-text-hover);
                background-color: var(--figma-color-bg-secondary);
            }
        }

        & .icon-preview {
            padding: 25px 0;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        & header {
            display: flex;
            flex-direction: column;
            gap: 10px;

            & h1 {
                font-size: 1.15em;
                margin: 0;
            }
        }

        & .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;

            & span {
                background-color: var(--figma-color-bg-tertiary);
                color: var(--figma-color-text-ontertiary);
                padding: 2px 5px;
                border-radius: 4px;
                font-size: 0.8em;
            }
        }

        & .actions {
            margin-top: 20px;
            display: grid;
            gap: 10px;
            grid-template-columns: 1fr 1fr;

            & button {
                padding: 10px;
                border: 1px solid var(--figma-color-border);
                border-radius: 4px;
                background-color: var(--figma-color-bg-secondary);
                color: var(--figma-color-text);
                cursor: pointer;

                &:hover {
                    background-color: var(--figma-color-bg-secondary-hover);
                }

                &.primary {
                    background-color: var(--figma-color-bg-brand);
                    color: var(--figma-color-text-onbrand);
                    border: 1px solid var(--figma-color-border-brand);

                    &:hover {
                        background-color: var(--figma-color-bg-brand-hover);
                    }
                }
            }
        }
    }
}
</style>