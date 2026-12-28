<template>
    <UiFlex direction="col" gap="g8" padding-block="p32">
        <UiText
            tag="div"
            size="fs20"
            weight="fw600"
            :class="$style.header"
        >
            <ServiceText :text="name" />
        </UiText>
        <ServiceCategory v-if="category" :category="category" />
        <ServiceBlockItem v-for="(item, i) in items" :key="i" v-bind="item" />
    </UiFlex>
</template>

<script setup lang="ts">
import { UiFlex, UiText } from 'turmag-vue-components';
import ServiceBlockItem from '@/components/main/service/ServiceBlockItem.vue';
import ServiceCategory from '@/components/main/service/ServiceCategory.vue';
import ServiceText from '@/components/main/service/ServiceText.vue';
import type { IServiceItem } from '@shared/types';

interface IProps {
    category?: string;
    items?: IServiceItem[];
    name: string;
}

defineProps<IProps>();
</script>

<style lang="scss" module>
    .header {
        margin-bottom: 20px;
    }
</style>
