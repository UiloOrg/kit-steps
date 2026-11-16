<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <USteps :active="1">
    <UStep title="填写信息" />
    <UStep title="确认内容" />
    <UStep title="完成" />
  </USteps>
</template>
