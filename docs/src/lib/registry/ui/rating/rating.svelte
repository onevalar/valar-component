<script lang="ts">
	import { untrack } from "svelte";
	import { ratingKey, score, watchReset } from "./rating-utils.js";

	const STAR_POINTS =
		"9 1.75 11.24 6.289 16.25 7.017 12.625 10.551 13.481 15.54 9 13.185 4.519 15.54 5.375 10.551 1.75 7.017 6.76 6.289 9 1.75";

	let {
		value = $bindable<number | undefined>(undefined),
		defaultValue = 0,
		max: limit = 5,
		readOnly = false,
		disabled = false,
		label = "Rating",
		name = "",
		onValueChange,
	}: {
		value?: number;
		defaultValue?: number;
		max?: number;
		readOnly?: boolean;
		disabled?: boolean;
		label?: string;
		name?: string;
		onValueChange?: (value: number) => void;
	} = $props();

	const max = $derived(score(limit, 100) || 1);
	const initial = untrack(() => value ?? defaultValue);
	$effect(() =>
		watchReset(btnEls[0], () => {
			hoverValue = null;
			if (value === undefined) internal = initial;
			else if (value !== initial) {
				value = initial;
				onValueChange?.(initial);
			}
		})
	);
	let internal = $state(untrack(() => defaultValue));
	let hoverValue = $state<number | null>(null);
	let btnEls = $state<Array<HTMLButtonElement | null>>([]);
	const current = $derived(score(value ?? internal, max));
	const preview = $derived(readOnly || disabled ? current : (hoverValue ?? current));

	function update(next: number) {
		if (readOnly || disabled) return;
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
	class="inline-flex flex-wrap text-foreground aria-disabled:opacity-50"
	data-slot="rating"
	role="radiogroup"
	tabindex="-1"
	aria-label={`${label}: ${current} / ${max}`}
	aria-disabled={disabled}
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
			aria-label={`${star} / ${max}`}
			data-active={isActive ? "true" : "false"}
			disabled={readOnly || disabled}
			tabindex={tabIndex}
			class="group grid size-7 place-items-center rounded-md outline-none focus-visible:bg-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground"
			onclick={() => update(isChecked ? 0 : star)}
			onmouseenter={() => {
				if (!readOnly && !disabled) hoverValue = star;
			}}
			onfocus={() => (hoverValue = null)}
			onkeydown={(event) => handleKeyDown(event, star)}
		>
			<span>
				<svg
					class="size-5 stroke-current fill-none group-data-[active=true]:fill-current"
					viewBox="0 0 18 18"
					aria-hidden="true"
				>
					<polygon points={STAR_POINTS} />
				</svg>
			</span>
		</button>
	{/each}
	{#if name}
		<input type="hidden" {name} value={current} {disabled} />
	{/if}
</div>
