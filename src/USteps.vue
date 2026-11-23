<script setup lang="ts">
import { computed, provide } from 'vue';

import { STEPS_KEY } from './steps.context';

import type { StepsEmits, StepsProps, StepsSlots } from './steps.types';

const props = withDefaults(defineProps<StepsProps>(), {
  active: 0,
  direction: 'horizontal',
  status: 'process',
  clickable: false,
});
const emit = defineEmits<StepsEmits>();
defineSlots<StepsSlots>();

const labelPlacement = computed(
  () => props.labelPlacement ?? (props.direction === 'horizontal' ? 'vertical' : 'horizontal'),
);

provide(STEPS_KEY, {
  active: computed(() => props.active),
  direction: computed(() => props.direction),
  status: computed(() => props.status),
  clickable: computed(() => props.clickable),
  labelPlacement,
  select: (index) => {
    if (!props.clickable) return;
    emit('select', index);
  },
});
</script>

<template>
  <ol
    class="u-steps"
    :class="[`u-steps--${direction}`, `u-steps--label-${labelPlacement}`]"
    role="list"
  >
    <slot />
  </ol>
</template>

<style scoped>
.u-steps {
  display: flex;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.u-steps--horizontal {
  flex-direction: row;
  align-items: flex-start;
}

.u-steps--vertical {
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.u-steps--horizontal > :deep(.u-step) {
  flex: 1 1 0;
  min-width: 0;
}
</style>
