<script lang="ts">
	import {
		Rating as SdkRating,
		RatingItem as SdkRatingItem,
	} from "@ui-sdk/svelte/rating";
	import { cn } from "$lib/utils.js";
	import { score } from "./rating-utils.js";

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
	const sdkValue = $derived(
		value === undefined ? undefined : score(value, max) || null
	);
	const sdkDefaultValue = $derived(score(defaultValue, max) || null);
</script>

<SdkRating
	value={sdkValue}
	defaultValue={value === undefined ? sdkDefaultValue : undefined}
	{max}
	step={1}
	deselectable={true}
	{readOnly}
	{disabled}
	name={name || undefined}
	aria-label={label}
	getValueLabel={(v, m) => `${v} / ${m}`}
	onValueChange={(next) => {
		const resolved = next === null ? 0 : score(next, max);
		if (value !== undefined) value = resolved;
		onValueChange?.(resolved);
	}}
	data-slot="rating"
	class="inline-flex flex-wrap text-foreground data-[disabled]:opacity-50 aria-disabled:opacity-50"
>
	<SdkRatingItem
		class="group relative grid size-7 place-items-center rounded-md [&_[data-slot=rating-radio]]:absolute [&_[data-slot=rating-radio]]:inset-0 [&_[data-slot=rating-radio]]:cursor-pointer [&_[data-slot=rating-radio]]:rounded-md [&_[data-slot=rating-radio]]:outline-none [&_[data-slot=rating-radio]:focus-visible]:bg-accent [&_[data-slot=rating-radio]:focus-visible]:ring-1 [&_[data-slot=rating-radio]:focus-visible]:ring-inset [&_[data-slot=rating-radio]:focus-visible]:ring-foreground [&>input]:sr-only"
	>
		{#snippet children(itemState)}
			<span class="pointer-events-none">
				<svg
					class={cn(
						"size-5 stroke-current",
						itemState.fill > 0 ? "fill-current" : "fill-none"
					)}
					viewBox="0 0 18 18"
					aria-hidden="true"
				>
					<polygon points={STAR_POINTS} />
				</svg>
			</span>
		{/snippet}
	</SdkRatingItem>
</SdkRating>
