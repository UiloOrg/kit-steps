<script lang="ts">
/** 单个步骤属性。 */
export interface StepProps {
  /**
   * 标题。
   * @en Step title.
   */
  title?: string;
  /**
   * 描述。
   * @en Step description.
   */
  description?: string;
  /**
   * 覆盖自动计算的状态。
   * @en Override the derived status.
   */
  status?: StepStatus;
  /**
   * 是否禁用点击。
   * @default false
   * @en Disable selection.
   */
  disabled?: boolean;
}

/** 单个步骤插槽。 */
export interface StepSlots {
  /** 自定义图标。 */
  icon?: () => unknown;
  /** 自定义标题与描述。 */
  default?: () => unknown;
}

/** 单个步骤事件。 */
export interface StepEmits {
  /** 步骤被点击。 */
  select: [];
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, onMounted, ref } from 'vue';

import { useStepsContext } from './steps.context';

import type { StepStatus } from './USteps.vue';

const rawProps = withDefaults(defineProps<StepProps>(), {
  title: '',
  description: '',
  status: undefined,
  disabled: false,
});
const emit = defineEmits<StepEmits>();
const props = useComponentProps('UStep', rawProps);
defineSlots<StepSlots>();

const ctx = useStepsContext();
const root = ref<HTMLElement | null>(null);
const index = ref(0);

onMounted(() => {
  const parent = root.value?.parentElement;
  if (!parent || !root.value) return;
  const position = Array.from(parent.children).indexOf(root.value);
  if (position >= 0) index.value = position;
});
const state = computed<StepStatus>(() => {
  if (props.status) return props.status;
  const active = ctx?.active.value ?? 0;
  if (index.value < active) return 'finish';
  if (index.value === active) return ctx?.status.value ?? 'process';
  return 'wait';
});
const current = computed(() => index.value === (ctx?.active.value ?? 0));
const clickable = computed(() => Boolean(ctx?.clickable.value) && !props.disabled);
const direction = computed(() => ctx?.direction.value ?? 'horizontal');
const labelPlacement = computed(() => ctx?.labelPlacement.value ?? 'horizontal');
const size = computed(() => ctx?.size.value ?? 'md');

const onClick = (): void => {
  if (!clickable.value) return;
  ctx?.select(index.value);
  emit('select');
};
</script>

<template>
  <li
    ref="root"
    class="u-step"
    :class="[
      `is-${state}`,
      `u-step--${direction}`,
      `u-step--label-${labelPlacement}`,
      `u-step--${size}`,
      { 'is-current': current, 'is-clickable': clickable, 'is-disabled': disabled },
    ]"
    v-bind="current ? { 'aria-current': 'step' } : {}"
  >
    <button
      class="u-step__trigger"
      type="button"
      :disabled="disabled"
      :aria-disabled="disabled ? 'true' : undefined"
      @click="onClick"
    >
      <span class="u-step__icon">
        <slot name="icon">
          <svg
            v-if="state === 'finish'"
            class="u-step__check"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="m5 12 4.5 4.5L19 7"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span v-else-if="state === 'error'" aria-hidden="true">!</span>
          <span v-else aria-hidden="true">{{ index + 1 }}</span>
        </slot>
      </span>
      <span class="u-step__body">
        <slot>
          <span class="u-step__title">{{ title }}</span>
          <span v-if="description" class="u-step__description">{{ description }}</span>
        </slot>
      </span>
    </button>
  </li>
</template>

<style scoped>
.u-step {
  position: relative;
  display: flex;
  min-width: 0;
}

.u-step__trigger {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-2);
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
}

.u-step.is-clickable .u-step__trigger {
  cursor: pointer;
}

.u-step__trigger:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-step.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.u-step__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-6);
  height: var(--uilo-space-6);
  border: calc(var(--uilo-space-1) / 2) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-none);
}

.u-step__check {
  width: var(--uilo-space-4);
  height: var(--uilo-space-4);
}

.is-process .u-step__icon,
.is-finish .u-step__icon {
  border-color: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary);
}

.is-finish .u-step__icon {
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.is-error .u-step__icon {
  border-color: var(--uilo-color-state-danger);
  color: var(--uilo-color-state-danger);
}

.u-step__body {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding-top: var(--uilo-space-1);
}

.u-step__title {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
}

.u-step__description {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.u-step--label-vertical .u-step__trigger {
  flex-direction: column;
  align-items: center;
  width: 100%;
  text-align: center;
}

.u-step--label-vertical .u-step__body {
  align-items: center;
}

.u-step--sm .u-step__icon {
  width: calc(var(--uilo-space-4) + var(--uilo-space-1));
  height: calc(var(--uilo-space-4) + var(--uilo-space-1));
  font-size: var(--uilo-font-size-12);
}

.u-step--sm .u-step__title {
  font-size: var(--uilo-font-size-13);
}

.u-step--sm .u-step__description {
  font-size: calc(var(--uilo-font-size-12) - var(--uilo-pixel-offset));
}

.u-step--sm.u-step--horizontal::after {
  top: calc(var(--uilo-space-2) + var(--uilo-space-1) / 2);
  left: calc(var(--uilo-space-4) + var(--uilo-space-1) + var(--uilo-space-2));
}

.u-step--sm.u-step--vertical::after {
  top: calc(var(--uilo-space-4) + var(--uilo-space-2));
  left: calc(var(--uilo-space-2) + var(--uilo-space-1) / 2);
}

.u-step--horizontal::after {
  position: absolute;
  top: calc(var(--uilo-space-3) - var(--uilo-pixel-offset));
  right: var(--uilo-space-2);
  left: calc(var(--uilo-space-6) + var(--uilo-space-2));
  height: calc(var(--uilo-space-1) / 2);
  background: var(--uilo-color-border-default);
  content: '';
}

.u-step--horizontal.u-step--label-vertical::after {
  right: calc(-50% + var(--uilo-space-3));
  left: calc(50% + var(--uilo-space-3));
}

.u-step--horizontal.is-finish::after {
  background: var(--uilo-color-action-primary);
}

.u-step--horizontal:last-child::after {
  display: none;
}

.u-step--vertical::after {
  position: absolute;
  top: calc(var(--uilo-space-6) + var(--uilo-space-1));
  bottom: calc(-1 * var(--uilo-space-4));
  left: calc(var(--uilo-space-3) - var(--uilo-pixel-offset));
  width: calc(var(--uilo-space-1) / 2);
  background: var(--uilo-color-border-default);
  content: '';
}

.u-step--vertical.is-finish::after {
  background: var(--uilo-color-action-primary);
}

.u-step--vertical:last-child::after {
  display: none;
}

/* 手机触屏：横向步骤已转纵向，隐藏横向连接线避免负向溢出 */
@media (pointer: coarse) and (width < 640px) {
  .u-step--horizontal::after {
    display: none;
  }
}
</style>
