<script setup lang="ts">
import { ref } from 'vue';

import { UStep, USteps } from '@uilo/kit-steps';

import StepsSelectProbe from './StepsSelectProbe.vue';

const active = ref(1);
const selected = ref<number[]>([]);
const stepEvents = ref(0);

const onSelect = (index: number): void => {
  active.value = index;
  selected.value = [...selected.value, index];
};
</script>

<template>
  <section id="coverage-steps">
    <section id="coverage-steps-clickable">
      <USteps :active="active" clickable @select="onSelect">
        <UStep title="步骤一" @select="stepEvents += 1" />
        <UStep title="步骤二" @select="stepEvents += 1" />
        <UStep title="步骤三" @select="stepEvents += 1" />
      </USteps>
      <p id="coverage-steps-log">
        active={{ active }}｜select={{ selected.join(',') }}｜step={{ stepEvents }}
      </p>
    </section>
    <section id="coverage-steps-static">
      <USteps :active="0">
        <UStep title="静态步骤" />
      </USteps>
    </section>
    <section id="coverage-steps-probe-wrap">
      <USteps :active="0">
        <UStep title="不可点击步骤" />
        <StepsSelectProbe />
      </USteps>
    </section>
  </section>
</template>
