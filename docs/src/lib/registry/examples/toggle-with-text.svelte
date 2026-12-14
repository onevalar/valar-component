<script lang="ts">
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let {
		toggleItalic = "Toggle italic",
		italic = "Italic",
		views = "Views",
		labels = ["List", "Grid", "Columns"],
	} = $props();
	let active = $state(0);
	const paths = [
		"M2 3h12M2 8h12M2 13h12",
		"M2 2h12v12H2zM8 2v12M2 8h12",
		"M2 2h12v12H2zM6 2v12M10 2v12",
	];
</script>

<div class="grid justify-items-start gap-4">
	<Toggle aria-label={toggleItalic}>
		<ItalicIcon />
		{italic}
	</Toggle>
	<div role="group" aria-label={views} class="flex flex-wrap gap-1">
		{#each labels as label, i (label)}
			<Toggle
				class="group/view"
				variant="outline"
				size="sm"
				aria-label={label}
				pressed={active === i}
				onPressedChange={(on) => (active = on ? i : -1)}
			>
				<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"
					><path d={paths[i]} /></svg
				>
				<span class="hidden group-hover/view:inline group-focus-visible/view:inline group-aria-pressed/view:inline"
					>{label}</span
				>
			</Toggle>
		{/each}
	</div>
</div>
