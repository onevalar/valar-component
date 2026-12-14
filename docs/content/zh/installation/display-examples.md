---
title: 信息展示示例
description: 切换框架即可操作示例、复制代码。所有数据仅在本地处理。
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import FrameworkUsage from "$lib/components/framework-usage.svelte";
  import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
</script>

## 搜索问答

搜索 CSV，展开匹配的答案。

<FrameworkUsage slug="faq-pro-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="faq-pro-01" title="搜索问答" />
{/snippet}

<ComponentPreview name="faq-pro-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 表格排序与分页

翻到最后一页，点击任务排序，观察页码回到第一页。

<FrameworkUsage slug="sorted-table-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="sorted-table-01" title="表格排序与分页" />
{/snippet}

<ComponentPreview name="sorted-table-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 阅读进度

聚焦更新记录，按 End 或 Home 查看进度变化。

<FrameworkUsage slug="scroll-progress-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="scroll-progress-01" title="阅读进度" />
{/snippet}

<ComponentPreview name="scroll-progress-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 世界时钟

在三个城市间对照时间，切换 12 和 24 小时制。

<FrameworkUsage slug="timezone-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="timezone-01" title="世界时钟" />
{/snippet}

<ComponentPreview name="timezone-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 公告栏

展开详情，关闭公告，再恢复公告。

<FrameworkUsage slug="banner-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="banner-01" title="公告栏" />
{/snippet}

<ComponentPreview name="banner-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 站点徽章

输入 docs.example，查看本地图标如何回退到首字母。不会访问输入的站点。

<FrameworkUsage slug="favicon-badge-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="favicon-badge-01" title="站点徽章" />
{/snippet}

<ComponentPreview name="favicon-badge-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>
