---
title: Interaction examples
description: Try six independent interactions. Input stays in the example.
---

<script>
	import FrameworkUsage from "$lib/components/framework-usage.svelte";
	import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

Saving and thinking are simulated. Use arrows to select commands and Esc to dismiss. Enter sends a prompt; Shift + Enter adds a line.

## flux button

<FrameworkUsage slug="flux-button-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="flux-button-01" title="flux button" />
{/snippet}

<ComponentPreview name="flux-button-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## theme toggle

<FrameworkUsage slug="theme-toggle-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="theme-toggle-01" title="theme toggle" />
{/snippet}

<ComponentPreview name="theme-toggle-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## checkbox group

<FrameworkUsage slug="checkbox-group-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="checkbox-group-01" title="checkbox group" />
{/snippet}

<ComponentPreview name="checkbox-group-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## command palette

<FrameworkUsage slug="command-palette-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="command-palette-01" title="command palette" />
{/snippet}

<ComponentPreview name="command-palette-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## ai input

<FrameworkUsage slug="ai-input-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="ai-input-01" title="ai input" />
{/snippet}

<ComponentPreview name="ai-input-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## thinking indicator

<FrameworkUsage slug="thinking-indicator-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="thinking-indicator-01" title="thinking indicator" />
{/snippet}

<ComponentPreview name="thinking-indicator-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>
