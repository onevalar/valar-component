<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Stepper } from "$lib/registry/ui/stepper/index.js";

	let {
		asyncValidationAndRetry = "Async validation and retry",
		validatingPleaseWait = "Validating, please wait…",
		validationSucceeded = "Validation succeeded",
		nextRunsTheSameValidation = "Next runs the same validation. Clicking it again will not start a second request.",
		previous = "Previous",
		validating = "Validating…",
		nextRetry = "Next / Retry",
		prepare = "Prepare",
		asyncValidation = "Async validation",
		finish = "Finish",
		theFirstCheckFailedRetry = "The first check failed. Retry, or return to the previous step to cancel the wait.",
		progressText = "Step {current} of {total}",
		incomplete = "Finish this step before continuing.",
		failed = "Unable to continue. Try again.",
		validatingStep = "Validating this step",
	} = $props();

	let attempts = 0;
	const steps = $derived([
		{ id: "prepare", title: prepare },
		{ id: "verify", title: asyncValidation },
		{ id: "done", title: finish },
	]);
	async function validate(from: string, _to: string, signal: AbortSignal) {
		if (from !== "verify") return true;
		await new Promise<void>((resolve, reject) => {
			const timer = setTimeout(() => {
				signal.removeEventListener("abort", abort);
				resolve();
			}, 1200);
			function abort() {
				clearTimeout(timer);
				reject(new DOMException("Aborted", "AbortError"));
			}
			signal.addEventListener("abort", abort, { once: true });
		});
		attempts++;
		return attempts > 1 || theFirstCheckFailedRetry;
	}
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
	beforeChange={validate}
	aria-label={asyncValidationAndRetry}
>
	{#snippet children({ step, index, pending, next, previous: goBack })}
		<div class="grid gap-4 rounded-md border p-4">
			<h3 class="font-medium">{step.title}</h3>
			<p role="status" class="text-sm text-muted-foreground">
				{pending
					? validatingPleaseWait
					: index === 2
						? validationSucceeded
						: nextRunsTheSameValidation}
			</p>
			<div class="flex gap-2">
				<Button variant="outline" disabled={index === 0} onclick={goBack}>{previous}</Button
				><Button disabled={pending || index === 2} onclick={next}
					>{pending ? validating : nextRetry}</Button
				>
			</div>
		</div>
	{/snippet}
</Stepper>
