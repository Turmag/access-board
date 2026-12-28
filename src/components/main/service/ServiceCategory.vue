<template>
    <div :class="$style.category">
        <UiText tag="div" line="lh140">
            Категория
        </UiText>
        <UiText tag="div" weight="fw600">
            <ServiceText :text="category" />
        </UiText>
    </div>
</template>

<script setup lang="ts">
import { UiText } from 'turmag-vue-components';
import ServiceText from '@/components/main/service/ServiceText.vue';

interface IProps {
    category: string;
}

defineProps<IProps>();
</script>

<style lang="scss" module>
    .category {
        display: grid;
        grid-template-columns: 120px minmax(0, 1fr);
        gap: 8px;

        @container (width < 380px) {
            grid-template-columns: minmax(0, 1fr);
            gap: 4px;
        }
    }
</style>
