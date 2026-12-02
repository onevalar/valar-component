<script lang="ts">
	import { untrack } from "svelte";
	import { onDestroy } from "svelte";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	const defaultCopy = {
		editSettings: "Edit settings",
		close: "Close",
		editProjectSettings: "Edit project settings",
		changeTheNameShownToThe: "Change the name shown to the project team.",
		projectName: "Project name",
		couldNotSaveYourSettingsTry: "Could not save your settings. Try again.",
		cancel: "Cancel",
		saving: "Saving…",
		retrySave: "Retry save",
		save: "Save",
		productTeam: "Product team",
		savedSettingsForValue: "Saved settings for {value}.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const id = $props.id();
	let open = $state(false);
	let pending = $state(false);
	let failed = $state(false);
	let savedName = $state(untrack(() => copy.productTeam));
	let draftName = $state("");
	let status = $state("");
	let timer: ReturnType<typeof setTimeout>;

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const name = draftName.trim();
		if (!name || pending) return;
		pending = true;
		timer = setTimeout(() => {
			pending = false;
			if (!failed) {
				failed = true;
				return;
			}
			savedName = name;
			status = copy.savedSettingsForValue.replace("{value}", () => String(name));
			open = false;
		}, 600);
	}

	function preventCloseWhileSaving(event: Event) {
		if (pending) event.preventDefault();
	}

	onDestroy(() => clearTimeout(timer));
</script>

<div class="grid justify-items-center gap-3">
	<Dialog.Root
		bind:open
		onOpenChange={(nextOpen) => {
			if (nextOpen) {
				draftName = savedName;
				failed = false;
				status = "";
			}
		}}
	>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline">{copy.editSettings}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content
			closeLabel={copy.close}
			showCloseButton={false}
			onEscapeKeydown={preventCloseWhileSaving}
			onInteractOutside={preventCloseWhileSaving}
		>
			<Dialog.Header>
				<Dialog.Title>{copy.editProjectSettings}</Dialog.Title>
				<Dialog.Description>{copy.changeTheNameShownToThe}</Dialog.Description>
			</Dialog.Header>
			<form class="grid gap-4" onsubmit={submit} aria-busy={pending}>
				<div class="grid gap-2">
					<Label for={`${id}-project-name`}>{copy.projectName}</Label>
					<Input id={`${id}-project-name`} bind:value={draftName} readonly={pending} required />
				</div>
				{#if failed && !pending}
					<p role="alert" class="text-sm text-destructive">
						{copy.couldNotSaveYourSettingsTry}
					</p>
				{/if}
				<Dialog.Footer>
					<Dialog.Close>
						{#snippet child({ props })}
							<Button {...props} disabled={pending} shape="pill" variant="outline"
								>{copy.cancel}</Button
							>
						{/snippet}
					</Dialog.Close>
					<Button type="submit" disabled={!draftName.trim()} loading={pending} shape="pill">
						{#if pending}<Spinner aria-hidden="true" />{/if}
						{pending ? copy.saving : failed ? copy.retrySave : copy.save}
					</Button>
				</Dialog.Footer>
			</form>
		</Dialog.Content>
	</Dialog.Root>
	<p role="status" class="min-h-5 text-xs text-muted-foreground">{status}</p>
</div>
