<template>
    <UiFlex align-items="center" gap="g16" :class="$style.wrapper">
        <VueMultiselect
            v-model="store.selectedCategory"
            :class="$style.select"
            :options="store.categories"
            :show-labels="false"
            :loading="isLoadingCategories"
            :disabled="isLoadingCategories"
            placeholder="Категория"
        >
            <template #noResult>
                -
            </template>
            <template #noOptions>
                -
            </template>
        </VueMultiselect>
        <SvgIcon
            :class="$style.cancel"
            width="20"
            height="20"
            :view-box-width="69"
            :view-box-height="69"
            icon-name="cancel"
            @click="resetFilter"
        />
    </UiFlex>
</template>

<script setup lang="ts">
import { UiFlex } from 'turmag-vue-components';
import VueMultiselect from 'vue-multiselect';
import { ref } from 'vue';
import { SvgIcon } from '@/components/kit';
import { useMainStore } from '@/stores/useMain.store';

const store = useMainStore();
const isLoadingCategories = ref(false);

const resetFilter = () => store.selectedCategory = '';
</script>

<style lang="scss" module>
    .wrapper {
        width: min(100%, 416px);
        min-width: 0;
    }

    .select {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .cancel {
        color: var(--color-text-default);
        cursor: pointer;
        user-select: none;
    }
</style>

<style lang="scss">
    .multiselect__select {
        width: 20px;
        padding: 0;
    }

    .multiselect__input,
    .multiselect__single {
        font-size: 16px;
    }

    .multiselect__tags {
        padding: 8px 18px 0 10px;
        border-color: #aaa !important;
        background: var(--background-color-default);
    }

    .multiselect__placeholder {
        margin-bottom: 5px;
        font-size: 16px;
    }

    .multiselect__option {
        text-transform: capitalize;
        white-space: normal;
    }

    .multiselect__option:not(.multiselect__option--selected, .multiselect__option--highlight) {
        background: var(--background-color-default);
        color: var(--color-text-default);
    }

    .multiselect__input,
    .multiselect__single,
    .multiselect__tags {
        background: var(--background-color-default) !important;
        color: var(--color-text-default) !important;
        text-transform: capitalize;
    }

    .multiselect__content-wrapper {
        &::-webkit-scrollbar {
            width: 15px;
            height: 15px;
        }

        &::-webkit-scrollbar-thumb {
            border-radius: 15px;
            background: var(--color-text-default);
        }

        &::-webkit-scrollbar-track {
            border-radius: 15px;
            background: var(--background-color-default);
        }
    }
</style>
