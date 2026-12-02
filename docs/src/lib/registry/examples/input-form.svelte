<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		name = "Name",
		email = "Email",
		phone = "Phone",
		reset = "Reset",
		submit = "Submit",
		countryText = "Country",
		address = "Address",
		canada = "Canada",
		unitedStates = "United States",
		unitedKingdom = "United Kingdom",
		receivesWorkspaceUpdates = "Receives workspace updates.",
		previewSubmitted = "Preview submitted.",
	} = $props();

	const id = $props.id();
	const countries = $derived([
		{ value: "us", label: unitedStates },
		{ value: "uk", label: unitedKingdom },
		{ value: "ca", label: canada },
	]);

	let country = $state("us");
	let submitted = $state(false);
</script>

<form
	class="w-full max-w-sm"
	onreset={() => {
		country = "us";
		submitted = false;
	}}
	onsubmit={(event) => {
		event.preventDefault();
		submitted = true;
	}}
>
	<Field.Group>
		<Field.Field>
			<Field.Label for={`${id}-name`}>{name}</Field.Label>
			<Input id={`${id}-name`} name="name" autocomplete="name" placeholder="Jordan Lee" required />
		</Field.Field>
		<Field.Field>
			<Field.Label for={`${id}-email`}>{email}</Field.Label>
			<Input
				id={`${id}-email`}
				name="email"
				type="email"
				autocomplete="email"
				placeholder="jordan@example.com"
				aria-describedby={`${id}-email-description`}
			/>
			<Field.Description id={`${id}-email-description`}
				>{receivesWorkspaceUpdates}</Field.Description
			>
		</Field.Field>
		<div class="grid gap-4 @md/field-group:grid-cols-2">
			<Field.Field>
				<Field.Label for={`${id}-phone`}>{phone}</Field.Label>
				<Input
					id={`${id}-phone`}
					name="phone"
					type="tel"
					autocomplete="tel"
					placeholder="+1 (555) 123-4567"
				/>
			</Field.Field>
			<Field.Field>
				<Field.Label for={`${id}-country`}>{countryText}</Field.Label>
				<Select.Root type="single" items={countries} bind:value={country}>
					<Select.Trigger id={`${id}-country`}>
						<Select.Value />
					</Select.Trigger>
					<Select.Content>
						<Select.Group>
							{#each countries as item (item.value)}
								<Select.Item value={item.value} label={item.label}>{item.label}</Select.Item>
							{/each}
						</Select.Group>
					</Select.Content>
				</Select.Root>
			</Field.Field>
		</div>
		<Field.Field>
			<Field.Label for={`${id}-address`}>{address}</Field.Label>
			<Input
				id={`${id}-address`}
				name="address"
				autocomplete="street-address"
				placeholder="123 Main St"
			/>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Button type="reset" variant="outline">{reset}</Button>
			<Button type="submit">{submit}</Button>
		</Field.Field>
		{#if submitted}<p role="status" class="text-xs text-muted-foreground">
				{previewSubmitted}
			</p>{/if}
	</Field.Group>
</form>
