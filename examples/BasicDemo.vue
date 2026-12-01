<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">横向步骤</h3>
      <USteps :active="1">
        <UStep title="填写信息" description="补充基础资料" />
        <UStep title="确认内容" description="检查并提交" />
        <UStep title="完成" description="等待审核" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵向步骤</h3>
      <USteps :active="1" direction="vertical" label-placement="horizontal">
        <UStep title="创建应用" description="填写应用信息" />
        <UStep title="配置能力" description="选择需要的模块" />
        <UStep title="发布上线" description="提交审核" />
      </USteps>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸步骤</h3>
      <USteps :active="1" size="sm">
        <UStep title="填写信息" />
        <UStep title="确认内容" />
        <UStep title="完成" />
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
