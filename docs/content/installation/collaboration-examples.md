---
title: Team collaboration examples
description: Format selected text, collect feedback, manage invitations, and track setup progress.
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import FrameworkUsage from "$lib/components/framework-usage.svelte";
  import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
</script>

Data stays in the current example. Feedback and invitations do not send email.

## Selection toolbar

Select text and press Ctrl or ⌘ with B or I. Repeat the shortcut to remove formatting.

<FrameworkUsage slug="selection-toolbar-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="selection-toolbar-01" title="Selection toolbar" />
{/snippet}

<ComponentPreview name="selection-toolbar-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Feedback

<FrameworkUsage slug="feedback-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="feedback-01" title="Feedback" />
{/snippet}

<ComponentPreview name="feedback-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Team invitations

<FrameworkUsage slug="team-invitation-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="team-invitation-01" title="Team invitations" />
{/snippet}

<ComponentPreview name="team-invitation-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Setup checklist

<FrameworkUsage slug="setup-checklist-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="setup-checklist-01" title="Setup checklist" />
{/snippet}

<ComponentPreview name="setup-checklist-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>
