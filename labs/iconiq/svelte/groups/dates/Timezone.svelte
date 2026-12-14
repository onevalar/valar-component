<script lang="ts">
	import type { Snippet } from "svelte";
	import { prefersReducedMotion, subscribeReducedMotion } from "../../../groups/dates/calendar-core";
	import {
		buildTimeLabelCells,
		formatTimezoneTime,
		resolveTimezone,
		resolveTimezoneAriaLive,
		subscribeClock,
		toTimezoneDateTime,
		type TimezoneAriaLive,
		type TimezoneFormat,
		type TimezoneZoneName,
	} from "../../../groups/dates/timezone-core";
	import RollingDigit from "./RollingDigit.svelte";

	let {
		zone,
		format = "12h",
		showAbbreviation = undefined,
		showZoneLabel = undefined,
		zoneName = "abbreviation",
		live = false,
		locale = "en-US",
		fallback = undefined,
		onError,
		animate = true,
		ariaLive = undefined,
	}: {
		zone: string;
		format?: TimezoneFormat;
		showAbbreviation?: boolean;
		showZoneLabel?: boolean;
		zoneName?: TimezoneZoneName;
		live?: boolean;
		locale?: string;
		fallback?: string | Snippet;
		onError?: (zone: string) => void;
		animate?: boolean;
		ariaLive?: TimezoneAriaLive;
	} = $props();

	const resolvedZone = $derived(resolveTimezone(zone));
	let now = $state<Date>(new Date());
	let reducedMotion = $state(prefersReducedMotion());

	$effect(() => subscribeReducedMotion((next) => (reducedMotion = next)));

	$effect(() => {
		if (!resolvedZone) {
			onError?.(zone);
			return;
		}
		return subscribeClock(live, (next) => {
			now = next;
		});
	});

	const showLabel = $derived(showZoneLabel ?? showAbbreviation ?? true);
	const shouldAnimate = $derived(animate && !reducedMotion);
	const resolvedAriaLive = $derived(resolveTimezoneAriaLive(ariaLive, live));
	const clockKey = $derived(
		`${resolvedZone ?? ""}-${format}-${showLabel ? zoneName : "plain"}-${live ? "live" : "minute"}`,
	);

	const label = $derived(
		resolvedZone
			? formatTimezoneTime({
					date: now,
					locale,
					timeZone: resolvedZone,
					format,
					showZoneLabel: showLabel,
					zoneName,
					live,
				})
			: "",
	);

	const dateTime = $derived(resolvedZone ? toTimezoneDateTime(now, resolvedZone) : "");
	const cells = $derived(buildTimeLabelCells(label));
</script>

{#if !resolvedZone}
	<output class="dates-tz-error" title={zone}>
		{#if typeof fallback === "function"}
			{@render fallback()}
		{:else}
			{fallback ?? `Unknown timezone: ${zone}`}
		{/if}
	</output>
{:else}
	<time class="dates-tz-clock" datetime={dateTime} title={`${zone} (${resolvedZone})`}>
		<span class="dates-lab-sr" aria-live={resolvedAriaLive}>{label}</span>
		{#if shouldAnimate}
			{#key clockKey}
				<span aria-hidden="true" style="display: inline-flex; align-items: baseline">
					{#each cells as cell (cell.key)}
						{#if cell.kind === "digit"}
							<RollingDigit char={cell.char} animate={shouldAnimate} />
						{:else if cell.kind === "colon"}
							<span class="dates-tz-colon" data-live={live || undefined} aria-hidden="true">
								{cell.char}
							</span>
						{:else if cell.kind === "space"}
							<span>&nbsp;</span>
						{:else}
							{#key cell.char}
								<span class="dates-tz-glyph">{cell.char}</span>
							{/key}
						{/if}
					{/each}
				</span>
			{/key}
		{:else}
			<span aria-hidden="true">{label}</span>
		{/if}
	</time>
{/if}
