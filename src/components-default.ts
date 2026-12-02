import type {
  StepProps as UStepProps,
  StepEmits as UStepEmits,
  StepSlots as UStepSlots,
} from './UStep.vue';
import type {
  StepsProps as UStepsProps,
  StepsEmits as UStepsEmits,
  StepsSlots as UStepsSlots,
} from './USteps.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UStep?: UiloComponentDefault<UStepProps, UStepEmits, UStepSlots>;
    USteps?: UiloComponentDefault<UStepsProps, UStepsEmits, UStepsSlots>;
  }
}
