---
title: Alert Dialog
description: A modal dialog that interrupts the user with important content and expects a response.
component: true
links:
  source: https://github.com/onevalar/valar-svelte/tree/main/docs/src/lib/registry/ui/alert-dialog
  doc: https://bits-ui.com/docs/components/alert-dialog
  api: https://bits-ui.com/docs/components/alert-dialog#api-reference
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import ComponentSource from "$lib/components/component-source.svelte";
	import PMAddComp from "$lib/components/pm-add-comp.svelte";
	import PMInstall from "$lib/components/pm-install.svelte";
	import Steps from "$lib/components/steps.svelte";
	import InstallTabs from "$lib/components/install-tabs.svelte";

	let { viewerData } = $props();
	import Step from "$lib/components/step.svelte";
</script>

<ComponentPreview name="alert-dialog-demo" title="Discard a draft">

<div></div>

</ComponentPreview>

## Review a role change

Choose a role, then review the change. Cancel or press Escape to restore the current role. Only Apply updates the badge.

<ComponentPreview name="alert-dialog-role" title="Review a role change">

<div></div>

</ComponentPreview>

[React preview](/framework-previews/react/index.html?example=alert-dialog-role-01) · [Vue preview](/framework-previews/vue/index.html?example=alert-dialog-role-01)

## Installation

<InstallTabs>
{#snippet cli()}
<PMAddComp name="alert-dialog" />
{/snippet}
{#snippet manual()}
<Steps>

<Step>

Install `bits-ui`:

</Step>

<PMInstall command="bits-ui -D" />

<Step>

Copy and paste the following code into your project.

</Step>
{#if viewerData}
	<ComponentSource item={viewerData} data-llm-ignore/>
{/if}

</Steps>
{/snippet}
</InstallTabs>

## Usage

The default and `appearance="confirmation"` share a compact surface with a 480 px maximum width. Pass `focusCancel` to start on the safe action. In the draft preview, this focuses Keep editing. Escape dismisses the confirmation, and Discard draft clears the local draft example.

Use `appearance="danger"` with a destructive action for deletion confirmations. Pass `loading` to `AlertDialog.Action` while submitting to keep focus on the pending button and prevent repeat activation. Keep the dialog open and show an error if the request fails. The delete preview simulates a failed first attempt and a successful retry.

```svelte showLineNumbers
<script lang="ts">
  import * as AlertDialog from "$lib/components/ui/alert-dialog/index.js";
  import { buttonVariants } from "$lib/components/ui/button/index.js";

  let open = $state(false);
</script>
```

```svelte showLineNumbers
<AlertDialog.Root bind:open>
  <AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}>
    Show Dialog
  </AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>
        This action cannot be undone. This will permanently delete your account
        from our servers.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action onclick={() => (open = false)}>Continue</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Basic

A basic alert dialog with a title, description, and cancel and continue buttons.

<ComponentPreview name="alert-dialog-basic">

<div></div>

</ComponentPreview>

## Small

Use the `size="sm"` prop to make the alert dialog smaller.

<ComponentPreview name="alert-dialog-small">

<div></div>

</ComponentPreview>

## Media

Use the `AlertDialog.Media` component to add a media element such as an icon or image to the alert dialog.

<ComponentPreview name="alert-dialog-media">

<div></div>

</ComponentPreview>

## Small with Media

Use the `size="sm"` prop to make the alert dialog smaller and the `AlertDialog.Media` component to add a media element such as an icon or image to the alert dialog.

<ComponentPreview name="alert-dialog-small-media">

<div></div>

</ComponentPreview>

## Destructive

Use the `AlertDialog.Action` component to add a destructive action button to the alert dialog.

<ComponentPreview name="alert-dialog-destructive">

<div></div>

</ComponentPreview>
