---
title: 团队协作示例
description: 给选中文字加格式、收集反馈、管理邀请和跟踪设置进度。
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import FrameworkUsage from "$lib/components/framework-usage.svelte";
  import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
</script>

数据只保留在当前示例中。发送反馈和邀请都不会发出邮件。

## 选区工具栏

选中文字后按 Ctrl 或 ⌘ 加 B 或 I，再按一次取消格式。

<FrameworkUsage slug="selection-toolbar-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="selection-toolbar-01" title="选区工具栏" />
{/snippet}

<ComponentPreview name="selection-toolbar-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 反馈

<FrameworkUsage slug="feedback-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="feedback-01" title="反馈" />
{/snippet}

<ComponentPreview name="feedback-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 团队邀请

<FrameworkUsage slug="team-invitation-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="team-invitation-01" title="团队邀请" />
{/snippet}

<ComponentPreview name="team-invitation-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 设置清单

<FrameworkUsage slug="setup-checklist-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="setup-checklist-01" title="设置清单" />
{/snippet}

<ComponentPreview name="setup-checklist-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>
