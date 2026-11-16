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
