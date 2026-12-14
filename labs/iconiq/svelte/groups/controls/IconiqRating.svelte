<script lang="ts">
	import { untrack } from "svelte";
	import { ratingKey } from "../../../groups/controls/data";

	const STAR_POINTS =
		"9 1.75 11.24 6.289 16.25 7.017 12.625 10.551 13.481 15.54 9 13.185 4.519 15.54 5.375 10.551 1.75 7.017 6.76 6.289 9 1.75";

	let {
		value = $bindable<number | undefined>(undefined),
		defaultValue = 0,
		max = 5,
		readOnly = false,
		name = "",
		onValueChange,
	}: {
		value?: number;
		defaultValue?: number;
		max?: number;
		readOnly?: boolean;
		name?: string;
		onValueChange?: (value: number) => void;
	} = $props();

	let internal = $state(untrack(() => defaultValue));
	let hoverValue = $state<number | null>(null);
	let btnEls = $state<Array<HTMLButtonElement | null>>([]);
	const current = $derived(value !== undefined ? value : internal);
	const preview = $derived(hoverValue ?? current);

	function update(next: number) {
		if (readOnly) return;
		hoverValue = null;
		if (current === next) return;
		if (value !== undefined) value = next;
		else internal = next;
		onValueChange?.(next);
	}

	function handleKeyDown(event: KeyboardEvent, star: number) {
		const next = ratingKey(event, star, max);
		if (next === undefined) return;
		event.preventDefault();
		btnEls[next === 0 ? 0 : next - 1]?.focus();
		update(next);
	}
</script>

<div
	class="vc-rating"
	role="radiogroup"
	tabindex="-1"
	aria-label="星级评分"
	aria-readonly={readOnly || undefined}
	data-readonly={readOnly ? "true" : undefined}
	onmouseleave={() => (hoverValue = null)}
>
	{#each Array.from({ length: max }, (_, i) => i) as index (index)}
		{@const star = index + 1}
		{@const isActive = index < preview}
		{@const isChecked = current === star}
		{@const tabIndex = readOnly ? -1 : isChecked || (current === 0 && index === 0) ? 0 : -1}
		<button
			bind:this={btnEls[index]}
			type="button"
			role="radio"
			aria-checked={isChecked}
			aria-label={`评分 ${star} 星`}
			data-active={isActive ? "true" : "false"}
			disabled={readOnly}
			tabindex={tabIndex}
			class="vc-rating-btn"
			onclick={() => update(isChecked ? 0 : star)}
			onmouseenter={() => {
				if (!readOnly) hoverValue = star;
			}}
			onfocus={() => (hoverValue = null)}
			onkeydown={(event) => handleKeyDown(event, star)}
		>
			<span class="vc-rating-icon" style="--vc-stagger: {index * 25}ms;">
				<svg class="vc-rating-svg" viewBox="0 0 18 18" aria-hidden="true">
					<polygon points={STAR_POINTS} />
				</svg>
			</span>
		</button>
	{/each}
	{#if name}
		<input type="hidden" {name} value={current} disabled={readOnly} />
	{/if}
</div>
