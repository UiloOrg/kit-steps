<script setup lang="ts">
import { ref } from 'vue';

import { UStep, USteps } from '@uilo/kit-steps';

const active = ref(1);
</script>

<template>
  <div class="example-stack">
    <USteps :active="active" clickable @select="active = $event">
      <UStep title="第一步" description="点击可切换" />
      <UStep title="第二步" description="当前步骤" />
      <UStep title="第三步" description="尚未开始" />
    </USteps>
    <USteps :active="1" status="error">
      <UStep title="提交" description="存在校验错误" />
      <UStep title="处理中" description="请修正后重试" />
      <UStep title="完成" />
    </USteps>
    <USteps :active="2">
      <UStep title="已禁用" disabled />
      <UStep title="自定义图标">
        <template #icon>★</template>
      </UStep>
      <UStep title="完成" />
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
