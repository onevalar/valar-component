<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Stepper } from "$lib/registry/ui/stepper/index.js";

	let {
		basicWorkflow = "Basic workflow",
		instructions = "Use the steps above or the buttons below. Arrow keys move focus; Enter or Space activates a step.",
		previousLabel = "Previous",
		nextLabel = "Next",
		enterDetails = "Enter details",
		details = "Details",
		reviewDetails = "Review details",
		review = "Review",
		finish = "Finish",
		complete = "Complete",
		progressText = "Step {current} of {total}",
		incomplete = "Finish this step before continuing.",
		failed = "Unable to continue. Try again.",
		validatingStep = "Validating this step",
	} = $props();

	const steps = $derived([
		{ id: "details", title: enterDetails, description: details },
		{ id: "review", title: reviewDetails, description: review },
		{ id: "complete", title: finish, description: complete },
	]);
</script>

<Stepper
	messages={{
		incomplete: incomplete,
		failed: failed,
		validating: validatingStep,
		progress: (current, total) =>
			progressText.replace("{current}", String(current)).replace("{total}", String(total)),
	}}
	{steps}
	aria-label={basicWorkflow}
>
	{#snippet children({ step, index, next, previous, pending })}
		<div class="grid gap-3 rounded-[10px] border-[0.5px] border-border bg-card p-3.5 text-card-foreground">
			<h3 class="text-[13px] font-medium">{step.title}</h3>
			<p class="text-xs leading-relaxed text-muted-foreground">
				{instructions}
			</p>
			<div class="flex gap-2">
				<Button size="sm" variant="outline" disabled={index === 0} onclick={previous}
					>{previousLabel}</Button
				><Button size="sm" variant="secondary" disabled={index === steps.length - 1 || pending} onclick={next}
					>{nextLabel}</Button
				>
			</div>
		</div>
	{/snippet}
</Stepper>
