<script lang="ts">
	import { onMount } from "svelte";
	import { Button } from "@valar/svelte-ui/button";
	import { watchSelection, commands, labels, type Command, type ToolbarProps } from "../selection";
	let { disabled, text, onCommand }: ToolbarProps = $props();
	let editor: HTMLDivElement, bar: HTMLDivElement;
	let active = $state<Command[]>([]);
	onMount(() => {
		if (!disabled) return watchSelection(editor, bar, (a) => (active = a), onCommand);
	});
</script>

<div
	class="editor"
	bind:this={editor}
	contenteditable={!disabled}
	role="textbox"
	aria-disabled={disabled}
	aria-multiline="true"
	tabindex={disabled ? -1 : 0}
	aria-label="编辑区"
>
	{text}
</div>
<div class="bar" hidden bind:this={bar} role="toolbar" aria-label="文字格式">
	{#each commands as c, i (c)}
		<Button
			variant="ghost"
			size="icon-sm"
			aria-label={labels[i]}
			aria-pressed={active.includes(c)}
			tabindex={i === 0 ? 0 : -1}>{c[0].toUpperCase()}</Button
		>
	{/each}
</div>
