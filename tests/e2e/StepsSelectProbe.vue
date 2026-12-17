<script setup lang="ts">
import { inject } from 'vue';

import { STEPS_KEY } from '../../src/steps.context';

const ctx = inject(STEPS_KEY, null);

const onClick = (): void => {
  ctx?.select(0);
};
</script>

<template>
  <li class="coverage-steps-probe">
    <button id="coverage-steps-probe" type="button" @click="onClick">调用步骤选择</button>
  </li>
</template>
