<template>
    <div :class="$style.row">
        <UiText tag="div" :class="$style.name">
            <ServiceText :text="name" />
        </UiText>
        <UiText tag="div" :class="$style.value" :data-value="value">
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
        grid-template-columns: 128px minmax(0, max-content) 40px;
        align-items: center;

        @container (width < 380px) {
            grid-template-columns: minmax(0, max-content) 40px 1fr;

            .name {
                grid-column: 1 / -1;
            }
        }
    }

    .name {
        margin-right: 8px;
    }

    .value {
        display: grid;
        grid-template-columns: minmax(0, 1fr);

        // Keep the original width available when a shortened value can expand again.
        &::before {
            content: attr(data-value);
            visibility: hidden;
            overflow: hidden;
            height: 0;
            white-space: nowrap;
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
