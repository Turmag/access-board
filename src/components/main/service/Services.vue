<template>
    <div :class="$style.servicesWrapper">
        <ServiceBlock
            v-for="(service, i) in filteredServices"
            :key="i"
            v-bind="service"
            :class="$style.block"
        />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ServiceBlock from '@/components/main/service/ServiceBlock.vue';
import { useMainStore } from '@/stores/useMain.store';
import type { IService } from '@shared/types';

const store = useMainStore();

const filteredServices = computed((): IService[] => {
    const query = store.filterWord.toLowerCase();
    const category = store.selectedCategory;
    if (!query && !category) return store.services;

    return store.services.filter(service => {
        if (category && !service.category?.includes(category)) return false;
        return !query || service.name.toLowerCase().includes(query)
            || service.items.some(item => item.value.toLowerCase().includes(query));
    });
});
</script>

<style lang="scss" module>
    .servicesWrapper {
        display: grid;
        column-gap: 24px;
        grid-template-columns: repeat(3, minmax(0, 1fr));

        @media screen and (width <= 1400px) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @media screen and (width <= 900px) {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    .block {
        min-width: 0;
        overflow-wrap: anywhere;
        container-type: inline-size;
        border-bottom: 1px solid #ddd;
    }
</style>
