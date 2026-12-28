<template>
    <div :class="$style.row">
        <UiText tag="div">
            <ServiceText :text="name" />
        </UiText>
        <UiText tag="div">
            <ServiceText :text="value" :href="isLink ? value : undefined" />
        </UiText>
        <button
            type="button"
            :aria-label="`Скопировать ${name}`"
            :class="$style.copy"
            @click="copy(value)"
        >
            <SvgIcon width="24" height="24" icon-name="copy" />
        </button>
    </div>
</template>

<script setup lang="ts">
import { UiText } from 'turmag-vue-components';
import ServiceText from './ServiceText.vue';
import { SvgIcon } from '@/components/kit';
import { copy } from '@shared/helpers';

interface IProps {
    isLink?: boolean;
    name: string;
    value: string;
}

defineProps<IProps>();
</script>

<style lang="scss" module>
    .row {
        display: grid;
        grid-template-columns: 120px minmax(0, 1fr) 40px;
        align-items: center;
        gap: 8px;

        @container (width < 380px) {
            grid-template-columns: minmax(0, 1fr) 40px;
            row-gap: 4px;

            .copy {
                grid-area: 1 / 2 / 3 / 3;
            }
        }
    }

    .copy {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        padding: 0;
        border-radius: 8px;
        border: 0;
        background: transparent;
        color: var(--color-text-default);
        cursor: pointer;
        user-select: none;

        &:hover {
            background-color: var(--background-color-help);
        }

        &:active {
            background-color: var(--color-border-default);
        }
    }
</style>
