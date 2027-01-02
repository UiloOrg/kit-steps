import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'USteps',
      slug: 'steps',
      siteId: 'kit',
      sitePath: 'components/steps',
      category: { 'zh-CN': '导航', 'en-US': 'Navigation' },
      since: '1.0.1',
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
