# USteps 步骤条

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

展示多步骤流程的当前进度与状态。

- 分类：导航
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-steps
```

按需引入样式：

```ts
import '@uilo/kit-steps/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UStep, USteps } from '@uilo/kit-steps';
</script>

<template>
  <div class="example-stack">
    <USteps :active="1">
      <UStep title="填写信息" description="补充基础资料" />
      <UStep title="确认内容" description="检查并提交" />
      <UStep title="完成" description="等待审核" />
    </USteps>
    <USteps :active="1" direction="vertical" label-placement="horizontal">
      <UStep title="创建应用" description="填写应用信息" />
      <UStep title="配置能力" description="选择需要的模块" />
      <UStep title="发布上线" description="提交审核" />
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

## 示例

- `BasicDemo.vue`：基础用法
- `StatesDemo.vue`：状态
