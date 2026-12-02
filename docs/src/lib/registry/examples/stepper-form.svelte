<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Stepper } from "$lib/registry/ui/stepper/index.js";

	let {
		multiStepForm = "Multi-step form",
		nameLabel = "Name",
		emailLabel = "Email",
		previousLabel = "Previous",
		submit = "Submit",
		nextLabel = "Next",
		confirmedLocallyNoNetworkRequest = "Confirmed locally (no network request sent)",
		personalInformation = "Personal information",
		contactEmail = "Contact email",
		confirmSubmission = "Confirm submission",
		enterYourNameFirst = "Enter your name first.",
		enterAValidEmailAddress = "Enter a valid email address.",
		progressText = "Step {current} of {total}",
		incomplete = "Finish this step before continuing.",
		failed = "Unable to continue. Try again.",
		validatingStep = "Validating this step",
	} = $props();

	let name = $state("");
	let email = $state("");
	let sent = $state(false);
	const steps = $derived([
		{ id: "name", title: personalInformation },
		{ id: "contact", title: contactEmail },
		{ id: "confirm", title: confirmSubmission },
	]);
	function validate(from: string) {
		if (from === "name" && !name.trim()) return enterYourNameFirst;
		if (from === "contact" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
			return enterAValidEmailAddress;
		return true;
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
	aria-label={multiStepForm}
>
	{#snippet children({ step, index, next, previous, pending })}
		<form
			class="grid gap-4 rounded-md border p-4"
			onsubmit={(event) => {
				event.preventDefault();
				if (index < 2) void next();
				else sent = true;
			}}
		>
			{#if step.id === "name"}<label for="stepper-name" class="text-sm font-medium"
					>{nameLabel}</label
				><Input id="stepper-name" bind:value={name} required />
			{:else if step.id === "contact"}<label for="stepper-email" class="text-sm font-medium"
					>{emailLabel}</label
				><Input id="stepper-email" type="email" bind:value={email} required />
			{:else}<p class="text-sm break-all">{name} · {email}</p>{/if}
			<div class="flex gap-2">
				<Button variant="outline" disabled={index === 0} onclick={previous}>{previousLabel}</Button
				><Button type="submit" disabled={pending || sent}>{index === 2 ? submit : nextLabel}</Button
				>
			</div>
			{#if sent && index === 2}<p role="status" class="text-sm">
					{confirmedLocallyNoNetworkRequest}
				</p>{/if}
		</form>
	{/snippet}
</Stepper>
