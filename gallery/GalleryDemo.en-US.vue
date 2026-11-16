<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <USteps :active="1">
    <UStep title="Details" />
    <UStep title="Review" />
    <UStep title="Done" />
  </USteps>
</template>
