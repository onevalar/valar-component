<script lang="ts">
	import { untrack } from "svelte";
	import {
		buildCheckboxSections,
		getOrderedCheckboxValues,
		type CheckboxGroupOption,
	} from "../../../groups/controls/data";

	let {
		options,
		value = $bindable<string[] | undefined>(undefined),
		defaultValue = [],
		maxVisible,
		name = "",
		showMoreLabel = "展开更多",
		showLessLabel = "收起",
		onChange,
	}: {
		options: CheckboxGroupOption[];
		value?: string[];
		defaultValue?: string[];
		maxVisible?: number;
		name?: string;
		showMoreLabel?: string;
		showLessLabel?: string;
		onChange?: (value: string[]) => void;
	} = $props();

	const uid = $props.id();
	let internal = $state<string[]>(untrack(() => [...defaultValue]));
	let expanded = $state(false);

	const selected = $derived(value !== undefined ? value : internal);
	const canCollapse = $derived(
		typeof maxVisible === "number" && maxVisible > 0 && options.length > maxVisible,
	);
	const forcedExpanded = $derived(
		canCollapse &&
			!expanded &&
			options.slice(maxVisible).some((opt) => selected.includes(opt.value)),
	);
	const isExpanded = $derived(expanded || forcedExpanded);
	const visibleOptions = $derived(
		canCollapse && !isExpanded ? options.slice(0, maxVisible) : options,
	);
	const hiddenCount = $derived(canCollapse ? options.length - visibleOptions.length : 0);
	const sections = $derived(buildCheckboxSections(visibleOptions));

	function toggle(option: CheckboxGroupOption) {
		if (option.disabled) return;
		const nextRaw = selected.includes(option.value)
			? selected.filter((v) => v !== option.value)
			: [...selected, option.value];
		const next = getOrderedCheckboxValues(options, nextRaw);
		if (value !== undefined) value = next;
		else internal = next;
		onChange?.(next);
	}
</script>

{#if options.length === 0}
	<p class="vc-empty">暂无可选项</p>
{:else}
	<div class="vc-cbg" role="group" aria-label="多选项列表">
		{#each sections as section, sectionIdx (section.key)}
			{@const headingId = section.label ? `${uid}-sec-${sectionIdx}` : undefined}
			<div
				class="vc-cbg-section"
				role={headingId ? "group" : undefined}
				aria-labelledby={headingId}
			>
				{#if section.label}
					<p id={headingId} class="vc-cbg-heading">{section.label}</p>
				{/if}
				{#each section.options as option (option.value)}
					{@const checked = selected.includes(option.value)}
					{@const labelId = `${uid}-lbl-${option.value}`}
					{@const descId = option.description ? `${uid}-desc-${option.value}` : undefined}
					{@const reasonId =
						option.disabled && option.disabledReason ? `${uid}-rsn-${option.value}` : undefined}
					{@const describedBy = [descId, reasonId].filter(Boolean).join(" ") || undefined}
					<button
						type="button"
						role="checkbox"
						aria-checked={checked}
						aria-labelledby={labelId}
						aria-describedby={describedBy}
						disabled={option.disabled}
						class="vc-cbg-row"
						onclick={() => toggle(option)}
					>
						<span class="vc-cbg-indicator" aria-hidden="true">
							<svg class="vc-cbg-tick" viewBox="0 0 24 24">
								<path d="M5 12.5l4.5 4.5L19 7.5" />
							</svg>
						</span>
						<span class="vc-cbg-copy">
							<span id={labelId} class="vc-cbg-label">{option.label}</span>
							{#if option.description}
								<span id={descId} class="vc-cbg-desc">{option.description}</span>
							{/if}
							{#if option.disabled && option.disabledReason}
								<span id={reasonId} class="vc-cbg-reason">{option.disabledReason}</span>
							{/if}
						</span>
					</button>
				{/each}
			</div>
		{/each}
		{#if name}
			{#each selected as val (val)}
				<input type="hidden" {name} value={val} />
			{/each}
		{/if}
		{#if canCollapse && !forcedExpanded}
			<button
				type="button"
				class="vc-cbg-more"
				aria-expanded={expanded}
				onclick={() => (expanded = !expanded)}
			>
				{expanded ? showLessLabel : `${showMoreLabel} (${hiddenCount})`}
			</button>
		{/if}
	</div>
{/if}
