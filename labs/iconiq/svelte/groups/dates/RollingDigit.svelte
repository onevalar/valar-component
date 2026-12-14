<script lang="ts">
	import { untrack } from "svelte";
	import { shouldDigitRollUp } from "../../../groups/dates/timezone-core";

	let { char, animate }: { char: string; animate: boolean } = $props();

	let prevChar = untrack(() => char);
	let roll = $state<{ prev: string; dir: "up" | "down"; seq: number } | null>(null);

	$effect(() => {
		const next = char;
		if (!animate) {
			prevChar = next;
			roll = null;
			return;
		}
		if (prevChar !== next) {
			const prev = prevChar;
			prevChar = next;
			const dir = shouldDigitRollUp(prev, next) ? "up" : "down";
			roll = { prev, dir, seq: (untrack(() => roll?.seq) ?? 0) + 1 };
		}
	});
</script>

{#if !animate}
	<span>{char}</span>
{:else}
	<span class="dates-tz-digit" aria-hidden="true">
		{#if roll}
			{#key roll.seq}
				<span
					class="dates-tz-digit-out"
					data-dir={roll.dir}
					onanimationend={() => (roll = null)}
				>
					{roll.prev}
				</span>
			{/key}
		{/if}
		{#key roll?.seq ?? 0}
			<span class={roll ? "dates-tz-digit-in" : undefined} data-dir={roll?.dir}>
				{char}
			</span>
		{/key}
	</span>
{/if}
