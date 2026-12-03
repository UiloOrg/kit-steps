<script lang="ts">
/**
 * 步骤状态。
 * @en Step status.
 */
export type StepStatus = 'wait' | 'process' | 'finish' | 'error';

/**
 * 步骤排列方向。
 * @en Step direction.
 */
export type StepDirection = 'horizontal' | 'vertical';

/**
 * 标题与描述相对图标的排布。
 * @en Placement of title and description relative to the icon.
 */
export type StepLabelPlacement = 'horizontal' | 'vertical';

/** 步骤条属性。 */
export interface StepsProps {
  /**
   * 当前步骤索引，从 0 开始。
   * @default 0
   * @en Active step index, starting at 0.
   */
  active?: number;
  /**
   * 排列方向。
   * @default 'horizontal'
   * @en Layout direction.
   */
  direction?: StepDirection;
  /**
   * 当前项状态。
   * @default 'process'
   * @en Status of the active step.
   */
  status?: StepStatus;
  /**
   * 是否允许点击切换步骤（仅发出事件，不自行改值）。
   * @default false
   * @en Allow step selection; only emits an event.
   */
  clickable?: boolean;
  /**
   * 标题与描述的排布方式；横向步骤默认在图标下方，纵向步骤默认在图标右侧。
   * @en Label placement around the icon; horizontal steps default below the icon, vertical steps default to the right.
   */
  labelPlacement?: StepLabelPlacement;
  /**
   * 尺寸。
   * @default 'md'
   * @en Step size.
   */
  size?: 'sm' | 'md';
}

/** 步骤条插槽。 */
export interface StepsSlots {
  /** 步骤项。 */
  default: () => unknown;
}

/** 步骤条事件。 */
export interface StepsEmits {
  /** 点击可交互步骤。 */
  select: [index: number];
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed, provide } from 'vue';

import { STEPS_KEY } from './steps.context';

const rawProps = withDefaults(defineProps<StepsProps>(), {
  active: 0,
  direction: 'horizontal',
  status: 'process',
  clickable: false,
  size: 'md',
});
const emit = defineEmits<StepsEmits>();
const props = useComponentProps('USteps', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md'], 'USteps');
defineSlots<StepsSlots>();

const resolvedLabelPlacement = computed(
  () => props.labelPlacement ?? (props.direction === 'horizontal' ? 'vertical' : 'horizontal'),
);

provide(STEPS_KEY, {
  active: computed(() => props.active),
  direction: computed(() => props.direction),
  status: computed(() => props.status),
  clickable: computed(() => props.clickable),
  labelPlacement: resolvedLabelPlacement,
  size: resolvedSize,
  select: (index) => {
    if (!props.clickable) return;
    emit('select', index);
  },
});
</script>

<template>
  <ol
    class="u-steps"
    :class="[
      `u-steps--${direction}`,
      `u-steps--label-${resolvedLabelPlacement}`,
      `u-steps--${resolvedSize}`,
    ]"
    role="list"
  >
    <slot />
  </ol>
</template>

<style scoped>
.u-steps {
  display: flex;
  width: 100%;
  min-width: 0;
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

/* 手机触屏：横向步骤自动转纵向，避免标题被压缩 */
@media (pointer: coarse) and (width < 640px) {
  .u-steps--horizontal {
    flex-direction: column;
    gap: var(--uilo-space-4);
  }

  .u-steps--horizontal > :deep(.u-step) {
    flex: none;
    width: 100%;
  }
}
</style>
