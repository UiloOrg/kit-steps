# USteps Steps

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Show progress and status across a multi-step flow.

- Category：Navigation
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-steps
```

Import styles：

```ts
import '@uilo/kit-steps/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <div class="example-stack">
    <USteps :active="1">
      <UStep title="Fill in details" description="Add basic information" />
      <UStep title="Review" description="Check and submit" />
      <UStep title="Done" description="Waiting for review" />
    </USteps>
    <USteps :active="1" direction="vertical" label-placement="horizontal">
      <UStep title="Create app" description="Enter app information" />
      <UStep title="Configure" description="Pick the modules you need" />
      <UStep title="Publish" description="Submit for review" />
    </USteps>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}
</style>
```

## API

## Examples

- `BasicDemo.en-US.vue`: Horizontal and vertical flows
- `StatesDemo.en-US.vue`: Status matrix and selection
