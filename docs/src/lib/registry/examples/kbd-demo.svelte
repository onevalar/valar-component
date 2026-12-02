<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		help = "Help",
		shiftAndS = "Shift and S",
		shiftAndTab = "Shift and Tab",
		hideShortcuts = "Hide shortcuts",
		showShortcutsText = "Show shortcuts",
		shortcutsAreShown = "Shortcuts are shown",
		shortcutsAreHidden = "Shortcuts are hidden",
		moveToTheNextControl = "Move to the next control",
		moveToThePreviousControl = "Move to the previous control",
	} = $props();

	let showShortcuts = $state(false);

	function toggleShortcuts() {
		showShortcuts = !showShortcuts;
	}
</script>

<div class="flex w-full max-w-xs flex-col items-start gap-4">
	<dl class="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 text-sm">
		<dt>{moveToTheNextControl}</dt>
		<dd class="justify-self-end"><Kbd.Root>Tab</Kbd.Root></dd>
		<dt>{moveToThePreviousControl}</dt>
		<dd class="justify-self-end">
			<Kbd.Group aria-label={shiftAndTab}>
				<Kbd.Root>⇧</Kbd.Root>
				<Kbd.Root>Tab</Kbd.Root>
			</Kbd.Group>
		</dd>
	</dl>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger
			class={buttonVariants({ variant: "outline" })}
			aria-keyshortcuts="Shift+S"
			onkeydown={(event) => {
				if (event.shiftKey && event.code === "KeyS" && !event.repeat) {
					event.preventDefault();
					toggleShortcuts();
				}
			}}>{help}</DropdownMenu.Trigger
		>
		<DropdownMenu.Content align="start">
			<DropdownMenu.Item onclick={toggleShortcuts}>
				{showShortcuts ? hideShortcuts : showShortcutsText}
				<Kbd.Group class="ml-auto" aria-label={shiftAndS}>
					<Kbd.Root appearance="inline">⇧</Kbd.Root>
					<Kbd.Root appearance="inline">S</Kbd.Root>
				</Kbd.Group>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
	<p class="text-sm text-muted-foreground" aria-live="polite">
		{showShortcuts ? shortcutsAreShown : shortcutsAreHidden}
	</p>
</div>
