/** 步骤状态。 */
export type StepStatus = 'wait' | 'process' | 'finish' | 'error';

/** 步骤排列方向。 */
export type StepDirection = 'horizontal' | 'vertical';

/** 标题与描述相对图标的排布。 */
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
