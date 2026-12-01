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
    <section class="demo-item">
      <h3 class="demo-item__title">Small steps</h3>
      <USteps :active="1" size="sm">
        <UStep title="Fill info" />
        <UStep title="Confirm" />
        <UStep title="Done" />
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
