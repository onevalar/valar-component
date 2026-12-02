<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const durationItems = [
		{
			get label() {
				return previewCopy("Hours", "小时");
			},
			value: "hours",
		},
		{
			get label() {
				return previewCopy("Days", "天");
			},
			value: "days",
		},
		{
			get label() {
				return previewCopy("Weeks", "周");
			},
			value: "weeks",
		},
	];

	let duration = $state(durationItems[0].value);
	const durationLabel = $derived(
		durationItems.find((item) => item.value === duration)?.label ?? previewCopy("Hours", "小时")
	);
</script>

<Example title="With Select and Input">
	<ButtonGroup>
		<Select.Root type="single" bind:value={duration}>
			<Select.Trigger aria-label={previewCopy("Duration unit", "时长单位")} id="duration">
				{durationLabel}
			</Select.Trigger>
			<Select.Content align="start">
				<Select.Group>
					{#each durationItems as item (item.value)}
						<Select.Item value={item.value} label={item.label}>
							{item.label}
						</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
		<Input aria-label={previewCopy("Duration", "时长")} />
	</ButtonGroup>
</Example>
