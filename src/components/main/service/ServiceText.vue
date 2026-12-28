<template>
    <div ref="container" :class="$style.container">
        <span
            ref="measure"
            :class="$style.measure"
            :data-text="text"
            aria-hidden="true"
        />
        <UiTooltipWrapper
            v-if="visible !== text"
            action="manual"
            :model-value="isOpen"
            interactive
            :duration="[150, 100]"
            @pointerdown="isTouch = $event.pointerType === 'touch'"
            @pointerenter="onPointerEnter"
            @pointerleave="onPointerLeave"
            @click="onTap"
            @click-outside="isOpen = false"
            @focusin="onFocus"
            @focusout="onBlur"
            @keydown.esc="isOpen = false"
        >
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
import {
    computed,
    ref,
    useTemplateRef,
    watch,
} from 'vue';

const props = defineProps<{ href?: string; text: string }>();
const container = useTemplateRef<HTMLDivElement>('container');
const measure = useTemplateRef<HTMLSpanElement>('measure');
const { width } = useElementSize(container);
const { width: fullWidth } = useElementSize(measure);
const isOpen = ref(false);
const isTouch = ref(false);

function onPointerEnter(event: PointerEvent) {
    if (event.pointerType === 'mouse') isOpen.value = true;
}

function onPointerLeave(event: PointerEvent) {
    if (event.pointerType === 'mouse') isOpen.value = false;
}

function onFocus(event: FocusEvent) {
    if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) {
        isTouch.value = false;
        isOpen.value = true;
    }
}

function onBlur() {
    if (!isTouch.value) isOpen.value = false;
}

function onTap(event: MouseEvent) {
    if (!isTouch.value || !event.detail) return;
    // Let a second tap follow the link after the full address has been shown.
    if (!isOpen.value) event.preventDefault();
    isOpen.value = !isOpen.value;
}

const visible = computed(() => {
    const element = container.value;
    // Compare layout widths at the same zoom level before measuring shortened variants.
    if (!element || !width.value || fullWidth.value <= width.value) return props.text;
    const style = getComputedStyle(element);
    return shortenMiddle(props.text, width.value, `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`);
});

watch([() => props.text, () => visible.value === props.text], () => {
    isOpen.value = false;
});
</script>

<style lang="scss" module>
    .container {
        overflow-x: clip;
        white-space: nowrap;
        line-height: 1.4;
    }

    .measure {
        visibility: hidden;
        display: block;
        width: max-content;
        height: 0;

        &::before {
            content: attr(data-text);
        }
    }

    .tooltip {
        max-width: min(350px, 90vw);
        overflow-wrap: anywhere;
        white-space: pre-wrap;
    }
</style>
