---
title: 交互组合示例
description: 试用六组独立交互。输入只保留在当前示例中。
---

<script>
	import FrameworkUsage from "$lib/components/framework-usage.svelte";
	import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

保存和思考均为模拟。命令面板用方向键选择、Esc 退出。提示词按 Enter 发送，Shift + Enter 换行。

## 保存反馈

<FrameworkUsage slug="flux-button-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="flux-button-01" title="保存反馈" />
{/snippet}

<ComponentPreview name="flux-button-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 局部主题

<FrameworkUsage slug="theme-toggle-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="theme-toggle-01" title="局部主题" />
{/snippet}

<ComponentPreview name="theme-toggle-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 通知订阅

<FrameworkUsage slug="checkbox-group-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="checkbox-group-01" title="通知订阅" />
{/snippet}

<ComponentPreview name="checkbox-group-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 命令搜索

<FrameworkUsage slug="command-palette-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="command-palette-01" title="命令搜索" />
{/snippet}

<ComponentPreview name="command-palette-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 本地提示词

<FrameworkUsage slug="ai-input-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="ai-input-01" title="本地提示词" />
{/snippet}

<ComponentPreview name="ai-input-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## 思考进度

<FrameworkUsage slug="thinking-indicator-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="thinking-indicator-01" title="思考进度" />
{/snippet}

<ComponentPreview name="thinking-indicator-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>
