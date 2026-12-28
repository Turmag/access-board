<template>
    <div ref="container" :class="$style.container">
        <UiTooltipWrapper v-if="visible !== text" action="mouseenter focusin">
            <template #trigger>
                <a
                    v-if="href"
                    :href="href"
                    :aria-label="text"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {{ visible }}
                </a>
                <span v-else tabindex="0">
                    {{ visible }}
                </span>
            </template>
            <UiTooltipContent :class="$style.tooltip">
                {{ text }}
            </UiTooltipContent>
        </UiTooltipWrapper>
        <a
            v-else-if="href"
            :href="href"
            target="_blank"
            rel="noopener noreferrer"
        >
            {{ text }}
        </a>
        <template v-else>
            {{ text }}
        </template>
    </div>
</template>

<script setup lang="ts">
import { shortenMiddle } from './shortenMiddle';
import { useElementSize } from '@vueuse/core';
import { UiTooltipContent, UiTooltipWrapper } from 'turmag-vue-components';
import { computed, useTemplateRef } from 'vue';

const props = defineProps<{ href?: string; text: string }>();
const container = useTemplateRef<HTMLDivElement>('container');
const { width } = useElementSize(container);
const visible = computed(() => {
    const element = container.value;
    if (!element || !width.value) return props.text;
    const style = getComputedStyle(element);
    return shortenMiddle(props.text, width.value, `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`);
});
</script>

<style lang="scss" module>
    .container {
        overflow: hidden;
        white-space: nowrap;
    }

    .tooltip {
        max-width: min(350px, 90vw);
        overflow-wrap: anywhere;
        white-space: pre-wrap;
    }
</style>
