/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'USteps',
  category: 'navigation',
  since: '0.1.0',
  i18n: {
    'zh-CN': { title: '步骤条', description: '展示多步骤流程的当前进度与状态。' },
    'en-US': {
      title: 'Steps',
      description: 'Show progress and status across a multi-step flow.',
    },
  },
} as const;
