<script lang="ts">
	import CircleIcon from "@lucide/svelte/icons/circle";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import RouteIcon from "@lucide/svelte/icons/route";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		label1Of = "1 of",
		done = "done",
		planAddDarkMode = "Plan: add dark mode",
		checkContrastOnTheCharts = "Check contrast on the charts",
		addAToggleToTheSettings = "Add a toggle to the settings page",
		addADarkVariantToThe = "Add a dark variant to the theme tokens",
		readTheThemeFromACookie = "Read the theme from a cookie on the server",
		storeTheThemeInACookie = "Store the theme in a cookie so the server renders the right one and the page does not flash on load.",
	} = $props();

	const steps = $derived([
		addADarkVariantToThe,
		readTheThemeFromACookie,
		addAToggleToTheSettings,
		checkContrastOnTheCharts,
	]);
</script>

<Trace.Root class="max-w-sm">
	<Trace.Collapsible open>
		<Trace.CollapsibleTrigger>
			<Trace.Line>
				<Trace.Icon>
					<RouteIcon />
				</Trace.Icon>
				<Trace.Title>{planAddDarkMode}</Trace.Title>
				<Trace.Description>{label1Of} {steps.length} {done}</Trace.Description>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent class="flex flex-col gap-3">
			<p>
				{storeTheThemeInACookie}
			</p>
			<Trace.Root>
				{#each steps as step, index (index)}
					<Trace.Line status={index > 0 ? "pending" : undefined}>
						<Trace.Icon>
							{#if index === 0}
								<CircleCheckIcon />
							{:else}
								<CircleIcon />
							{/if}
						</Trace.Icon>
						<Trace.Title>{step}</Trace.Title>
					</Trace.Line>
				{/each}
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Trace.Root>
