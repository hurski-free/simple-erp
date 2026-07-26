<script setup lang="ts">
import { computed } from 'vue';
import type { TAtomSize } from '../../atom.types';


const props = defineProps<{
  path: string,
  size?: TAtomSize,
}>();

const icons = import.meta.glob('/src/assets/icons/*/**.svg', { eager: true });

const currentIcon = computed(() => {
  const path = `/src/assets/icons${props.path}.svg`;
  return (icons[path] as any)?.default || null;
});

const iconClass = computed(() => {
  switch (props.size) {
    case 'xs':
      return 'inline-icon--xs';
    case 'sm':
      return 'inline-icon--sm';
    case 'md':
      return 'inline-icon--md';
    case 'lg':
      return 'inline-icon--lg';
  }
});
</script>

<template>
  <component 
    :is="currentIcon" 
    v-if="currentIcon" 
    class="inline-icon"
    :class="iconClass"
  />
</template>

<style scoped lang="scss">
@use "./SvgIcon.scss" as *;
</style>
