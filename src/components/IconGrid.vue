<template>
    <main ref="mainRef" @scroll="onScroll">
        <div ref="outerRef" class="icons-outer" :style="{ height: totalHeight + 'px' }">
            <div
                class="icons"
                :style="{
                  transform: `translateY(${offsetY}px)`,
                  gridTemplateColumns: `repeat(${colCount}, 64px)`
                }"
            >
                <button
                    v-for="icon in visibleIcons"
                    :key="icon.name"
                    @click="selectIcon(icon)"
                    @auxclick="importIcon(icon.name)"
                >
                    <img
                      v-intersect="icon.name"
                      :src="loadedMap[icon.name] ? getIconUrl(icon) : PLACEHOLDER"
                      alt=""
                    />
                </button>
            </div>
        </div>
    </main>
</template>

<script lang="ts" setup>
import { Icon } from '../icon-manager';
import { computed, onMounted, onUnmounted, reactive, ref, watch, type Directive } from 'vue';

const props = defineProps<{
    icons: Array<Icon>;
}>();

const emits = defineEmits<{
    selectIcon: [icon: Icon]
}>();

// Grid/item constants
const ITEM_SIZE = 64; // px
const GAP = 5; // px (matches CSS)
const ROW_HEIGHT = ITEM_SIZE + GAP; // effective row height with gap
const BUFFER_ROWS = 2; // render a bit extra above/below

// Refs to measure and listen
const mainRef = ref<HTMLElement | null>(null);
const outerRef = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewportHeight = ref(0);
const containerWidth = ref(0);

// Calculate column count from available width
const colCount = computed(() => {
  const width = containerWidth.value || 1;
  return Math.max(1, Math.floor((width + GAP) / (ITEM_SIZE + GAP)));
});

const totalRows = computed(() => Math.ceil((props.icons?.length || 0) / colCount.value));
const totalHeight = computed(() => Math.max(0, totalRows.value * ROW_HEIGHT - GAP));

// Derive visible window
const startRow = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW_HEIGHT) - BUFFER_ROWS));
const visibleRowCount = computed(() => Math.ceil((viewportHeight.value || 0) / ROW_HEIGHT) + 2 * BUFFER_ROWS);
const endRow = computed(() => Math.min(totalRows.value, startRow.value + visibleRowCount.value));

const startIndex = computed(() => startRow.value * colCount.value);
const endIndex = computed(() => Math.min(props.icons.length, endRow.value * colCount.value));
const visibleIcons = computed(() => props.icons.slice(startIndex.value, endIndex.value));
const offsetY = computed(() => startRow.value * ROW_HEIGHT);

function onScroll() {
  if (mainRef.value) {
    scrollTop.value = mainRef.value.scrollTop;
  }
}

// Keep measurements up to date
let resizeObs: ResizeObserver | null = null;
function setupMeasurements() {
  if (mainRef.value) {
    viewportHeight.value = mainRef.value.clientHeight;
  }
  if (outerRef.value) {
    containerWidth.value = outerRef.value.clientWidth;
  }
}

onMounted(() => {
  setupMeasurements();
  resizeObs = new ResizeObserver(() => setupMeasurements());
  if (mainRef.value) resizeObs.observe(mainRef.value);
  if (outerRef.value) resizeObs.observe(outerRef.value);
});

onUnmounted(() => {
  if (resizeObs) resizeObs.disconnect();
});

watch(() => props.icons.length, () => {
  // Reset scroll when icons dataset changes significantly (optional: keep position)
  // scrollTop.value = 0;
});

// Posting icon to host
function importIcon(iconName: string) {
	parent.postMessage({
        pluginMessage: {
            type: 'IMPORT_ICON',
            iconName: iconName,
        },
    }, '*',);
}

function selectIcon(icon: Icon) {
    emits('selectIcon', icon);
}

// Data URL cache to avoid re-encoding SVGs repeatedly
const dataUrlCache = new Map<string, string>();
function getIconUrl(icon: Icon): string {
  let url = dataUrlCache.get(icon.name);
  if (!url) {
    url = svgToDataUrl(icon.icon);
    dataUrlCache.set(icon.name, url);
  }
  return url;
}

function svgToDataUrl(svg: string): string {
  const encoded = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${encoded}`;
}

// Lazy load images with IntersectionObserver
const loadedMap = reactive<Record<string, boolean>>({});
const PLACEHOLDER = 'data:image/gif;base64,0==';

const vIntersect: Directive<HTMLImageElement, string> = {
  mounted(el, binding) {
    const iconName = binding.value;
    const root = mainRef.value;
    const observer = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          loadedMap[iconName] = true;
          obs.unobserve(entry.target);
        }
      }
    }, {
      root: root ?? null,
      rootMargin: '200px',
      threshold: 0.01,
    });
    observer.observe(el);
  }
};

// expose directive to template
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
defineExpose({ vIntersect });
</script>

<style scoped>
main {
    padding: 15px;
    overflow-y: auto;
}

.icons-outer {
    position: relative;
}

.icons {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: grid;
    gap: 5px;
    justify-content: center;
    align-items: flex-start;
}

.icons button {
    background-color: var(--figma-color-bg-secondary);
    border: 1px solid var(--figma-color-border);
    color: var(--figma-color-text);
    width: 64px;
    height: 64px;
    border-radius: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.icons button img {
    width: 48px;
    height: 48px;
    max-width: 100%;
    max-height: 100%;
    display: block;
}

.icons button:hover {
    background-color: var(--figma-color-bg-secondary-hover);
}

.icons button:active {
    background-color: var(--figma-color-bg-secondary-active);
}

.icons button:focus {
    outline: none;
    box-shadow: 0 0 0 2px var(--figma-color-bg-secondary-active);
}
</style>