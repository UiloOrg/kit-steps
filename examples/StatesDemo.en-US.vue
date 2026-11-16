<script setup lang="ts">
import { ref } from 'vue';

import { UStep, USteps } from '@uilo/kit-steps';

const active = ref(1);
</script>

<template>
  <div class="example-stack">
    <USteps :active="active" clickable @select="active = $event">
      <UStep title="Step one" description="Click to switch" />
      <UStep title="Step two" description="Current step" />
      <UStep title="Step three" description="Not started" />
    </USteps>
    <USteps :active="1" status="error">
      <UStep title="Submit" description="Validation failed" />
      <UStep title="Processing" description="Fix and retry" />
      <UStep title="Done" />
    </USteps>
    <USteps :active="2">
      <UStep title="Disabled" disabled />
      <UStep title="Custom icon">
        <template #icon>★</template>
      </UStep>
      <UStep title="Done" />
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
