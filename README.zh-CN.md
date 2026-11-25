# USteps 步骤条

[English](https://github.com/UiloOrg/kit-steps/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

展示多步骤流程的当前进度与状态。

- 分类：导航
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-steps](https://github.com/UiloOrg/kit-steps)

## 安装

```bash
pnpm add @uilo/kit-steps
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `StatesDemo.vue`：状态

## API
