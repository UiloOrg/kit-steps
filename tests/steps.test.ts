import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { describe, expect, it } from 'vitest';

import { UStep, USteps } from '../src';

const steps = (titles = ['填写信息', '确认内容', '完成']) =>
  titles.map((title, index) => h(UStep, { title, description: `第 ${index + 1} 步` }));

describe('USteps', () => {
  it('渲染标题与描述', async () => {
    const wrapper = mount(USteps, { slots: { default: () => steps() } });
    await nextTick();
    expect(wrapper.findAll('.u-step')).toHaveLength(3);
    expect(wrapper.text()).toContain('填写信息');
    expect(wrapper.text()).toContain('第 2 步');
  });

  it('按 active 计算完成、进行与等待状态', async () => {
    const wrapper = mount(USteps, { props: { active: 1 }, slots: { default: () => steps() } });
    await nextTick();
    const items = wrapper.findAll('.u-step');
    expect(items[0]?.classes()).toContain('is-finish');
    expect(items[1]?.classes()).toContain('is-process');
    expect(items[2]?.classes()).toContain('is-wait');
    expect(items[1]?.attributes('aria-current')).toBe('step');
    expect(items[0]?.attributes('aria-current')).toBeUndefined();
  });

  it('当前项状态可覆盖为 error', async () => {
    const wrapper = mount(USteps, {
      props: { active: 0, status: 'error' },
      slots: { default: () => steps() },
    });
    await nextTick();
    expect(wrapper.findAll('.u-step')[0]?.classes()).toContain('is-error');
  });

  it('单步 status 优先于自动计算', async () => {
    const wrapper = mount(USteps, {
      props: { active: 0 },
      slots: {
        default: () => [h(UStep, { title: 'A', status: 'finish' }), h(UStep, { title: 'B' })],
      },
    });
    await nextTick();
    expect(wrapper.findAll('.u-step')[0]?.classes()).toContain('is-finish');
  });

  it('clickable 时点击发出 select，禁用步骤不触发', async () => {
    const wrapper = mount(USteps, {
      props: { clickable: true },
      slots: {
        default: () => [h(UStep, { title: 'A' }), h(UStep, { title: 'B', disabled: true })],
      },
    });
    await nextTick();
    await wrapper.findAll('.u-step__trigger')[0]?.trigger('click');
    await wrapper.findAll('.u-step__trigger')[1]?.trigger('click');
    expect(wrapper.emitted('select')).toEqual([[0]]);
  });

  it('非 clickable 时不发出 select', async () => {
    const wrapper = mount(USteps, { slots: { default: () => steps() } });
    await nextTick();
    await wrapper.find('.u-step__trigger').trigger('click');
    expect(wrapper.emitted('select')).toBeUndefined();
  });

  it('横向默认将标签居中在图标下方，纵向默认放在右侧', async () => {
    const horizontal = mount(USteps, { slots: { default: () => steps() } });
    await nextTick();
    expect(horizontal.classes()).toContain('u-steps--label-vertical');
    expect(horizontal.findAll('.u-step')[0]?.classes()).toContain('u-step--label-vertical');

    const vertical = mount(USteps, {
      props: { direction: 'vertical' },
      slots: { default: () => steps() },
    });
    await nextTick();
    expect(vertical.classes()).toContain('u-steps--label-horizontal');
    expect(vertical.findAll('.u-step')[0]?.classes()).toContain('u-step--label-horizontal');
  });

  it('纵向排列与标签位置映射为类名', async () => {
    const wrapper = mount(USteps, {
      props: { direction: 'vertical', labelPlacement: 'vertical' },
      slots: { default: () => steps() },
    });
    await nextTick();
    expect(wrapper.classes()).toContain('u-steps--vertical');
    expect(wrapper.findAll('.u-step')[0]?.classes()).toContain('u-step--vertical');
    expect(wrapper.findAll('.u-step')[0]?.classes()).toContain('u-step--label-vertical');
  });

  it('支持自定义图标插槽', async () => {
    const wrapper = mount(USteps, {
      slots: {
        default: () =>
          h(UStep, { title: 'A' }, { icon: () => h('span', { class: 'custom-icon' }, '★') }),
      },
    });
    await nextTick();
    expect(wrapper.find('.custom-icon').exists()).toBe(true);
  });

  it('支持小尺寸', async () => {
    const wrapper = mount(USteps, { props: { size: 'sm' }, slots: { default: () => steps() } });
    await nextTick();
    expect(wrapper.classes()).toContain('u-steps--sm');
    expect(wrapper.findAll('.u-step')[0]?.classes()).toContain('u-step--sm');
  });
});
