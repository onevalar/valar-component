<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import { onDestroy } from "svelte";
	import { toast } from "svelte-sonner";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Toaster } from "$lib/registry/ui/sonner/index.js";

	let {
		copyIssueIdLabel = "Copy issue ID",
		copyFeedback = "Copy feedback",
		dismiss = "Dismiss",
		unableToCopyIssueId = "Unable to copy issue ID",
		copied = '"{id}" copied to clipboard',
	} = $props();

	const exampleIssueId = "VLR-42";
	const toasterId = $props.id();
	const notificationId = `${toasterId}-copy`;
	let active = true;

	async function copyIssueId() {
		try {
			await navigator.clipboard.writeText(exampleIssueId);
			if (active) {
				toast.info(
					copied.replace("{id}", () => exampleIssueId),
					{ id: notificationId, toasterId }
				);
			}
		} catch {
			if (active) toast.error(unableToCopyIssueId, { id: notificationId, toasterId });
		}
	}

	onDestroy(() => {
		active = false;
		if (typeof window !== "undefined") toast.dismiss(notificationId);
	});
</script>

<Button variant="outline" size="sm" onclick={copyIssueId}>
	<CopyIcon />
	{copyIssueIdLabel}
</Button>

<Toaster
	id={toasterId}
	appearance="workspace"
	containerAriaLabel={copyFeedback}
	closeButtonAriaLabel={dismiss}
	hotkey={["altKey", "KeyY"]}
/>
