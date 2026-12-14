<script lang="ts">
	import { onMount, untrack } from "svelte";
	import { wheel, type WheelProps } from "../wheel";
	let { options, initial, disabled, onChange, onValueCommit }: WheelProps = $props();
	let node = $state<HTMLDivElement>();
	let index = $state(untrack(() => initial));
	onMount(() => {
		if (node)
			return wheel(node, options, initial, (i) => (index = i), onChange, onValueCommit);
	});
</script>

{#if options.length}
	<div
		class="wheel"
		bind:this={node}
		role="listbox"
		aria-label="小时"
		aria-orientation="vertical"
		aria-disabled={disabled}
		aria-activedescendant="hour-{index}"
		tabindex={disabled ? -1 : 0}
	>
		<div>
			{#each options as option, i (option.value)}<div
					role="option"
					id="hour-{i}"
					aria-disabled={option.disabled}
					aria-selected={i === index}
				>
					{option.label}
				</div>{/each}
		</div>
	</div>
	<input type="hidden" name="hour" {disabled} value={options[index].value} />
{:else}<p>无可选时间</p>{/if}
