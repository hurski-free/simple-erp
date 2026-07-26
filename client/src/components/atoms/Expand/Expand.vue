<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  expanded: {
    type: Boolean,
    default: false,
  },
  headerClass: {
    type: String,
    default: '',
  },
});

const expanded = ref(props.expanded);

const toggleExpanded = () => {
  expanded.value = !expanded.value;
};
</script>

<template>
  <div class="expand">
    <div class="expand__header" :class="headerClass" @click="toggleExpanded">
      <span>{{ title }}</span>
      <span>
        <SvgIcon :path="'/utils/chevron-less'" class="expand__icon" :class="{ 'expand__icon--expanded': expanded }" />
      </span>
    </div>
    <div class="expand__content" :class="{ 'expand__content--expanded': expanded }">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "./Expand.scss" as *;
</style>