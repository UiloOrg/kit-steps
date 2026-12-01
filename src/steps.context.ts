import { inject, type ComputedRef, type InjectionKey } from 'vue';

import type { StepDirection, StepLabelPlacement, StepStatus } from './USteps.vue';

/** 步骤条上下文。 */
export interface StepsContext {
  active: ComputedRef<number>;
  direction: ComputedRef<StepDirection>;
  status: ComputedRef<StepStatus>;
  clickable: ComputedRef<boolean>;
  labelPlacement: ComputedRef<StepLabelPlacement>;
  size: ComputedRef<'sm' | 'md'>;
  select: (index: number) => void;
}

export const STEPS_KEY: InjectionKey<StepsContext> = Symbol('uilo-steps');

/** 读取步骤条上下文；独立使用 UStep 时返回 null。 */
export const useStepsContext = (): StepsContext | null => inject(STEPS_KEY, null);
