<script setup lang="ts">
import { computed, provide } from 'vue';

import { STEPS_KEY } from './steps.context';

import type { StepsEmits, StepsProps, StepsSlots } from './steps.types';

const props = withDefaults(defineProps<StepsProps>(), {
  active: 0,
  direction: 'horizontal',
  status: 'process',
  clickable: false,
  labelPlacement: 'horizontal',
});
const emit = defineEmits<StepsEmits>();
defineSlots<StepsSlots>();

provide(STEPS_KEY, {
  active: computed(() => props.active),
  direction: computed(() => props.direction),
  status: computed(() => props.status),
  clickable: computed(() => props.clickable),
  labelPlacement: computed(() => props.labelPlacement),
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

.u-steps--horizontal > :deep(.u-step:last-child) {
  flex: 0 0 auto;
}
</style>
