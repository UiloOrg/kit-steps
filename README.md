# USteps Steps

English | [简体中文](https://github.com/UiloOrg/kit-steps/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Show progress and status across a multi-step flow.

- Category：Navigation
- Since：0.1.0
- Repository：[UiloOrg/kit-steps](https://github.com/UiloOrg/kit-steps)

## Install

```bash
pnpm add @uilo/kit-steps
```

## Usage

```vue
<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Horizontal steps</h3>
      <USteps :active="1">
        <UStep title="Fill info" description="Add basic info" />
        <UStep title="Confirm" description="Review and submit" />
        <UStep title="Done" description="Wait for review" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical steps</h3>
      <USteps :active="1" direction="vertical" label-placement="horizontal">
        <UStep title="Create app" description="Enter app info" />
        <UStep title="Configure" description="Choose modules" />
        <UStep title="Publish" description="Submit for review" />
      </USteps>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Horizontal and vertical flows
- `StatesDemo.en-US.vue`: Status matrix and selection

## API

### UStep

#### Props

| Prop           | Type         | Default | Description                |
| -------------- | ------------ | ------- | -------------------------- |
| `title?`       | `string`     | `—`     | Step title.                |
| `description?` | `string`     | `—`     | Step description.          |
| `status?`      | `StepStatus` | `—`     | Status of the active step. |
| `disabled?`    | `boolean`    | `false` | Disable selection.         |

#### Events

| Event    | Payload | Description |
| -------- | ------- | ----------- |
| `select` | `[]`    | —           |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `icon`    | —       | —           |
| `default` | —       | Step items. |

### USteps

#### Props

| Prop              | Type                 | Default        | Description                                |
| ----------------- | -------------------- | -------------- | ------------------------------------------ |
| `active?`         | `number`             | `0`            | Active step index, starting at 0.          |
| `direction?`      | `StepDirection`      | `'horizontal'` | Layout direction.                          |
| `status?`         | `StepStatus`         | `'process'`    | Status of the active step.                 |
| `clickable?`      | `boolean`            | `false`        | Allow step selection; only emits an event. |
| `labelPlacement?` | `StepLabelPlacement` | `—`            | Label placement around the icon.           |

#### Events

| Event    | Payload           | Description |
| -------- | ----------------- | ----------- |
| `select` | `[index: number]` | —           |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Step items. |

### Type definitions

#### `StepStatus`

步骤状态。

```ts
'wait' | 'process' | 'finish' | 'error';
```

#### `StepDirection`

步骤排列方向。

```ts
'horizontal' | 'vertical';
```

#### `StepLabelPlacement`

标题与描述相对图标的排布。

```ts
'horizontal' | 'vertical';
```
