<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const plans = $derived([
		{
			name: "Starter",
			label: previewCopy("Starter", "入门版"),
			description: previewCopy(
				"Perfect for individuals getting started.",
				"适合刚起步的个人用户。"
			),
		},
		{
			name: "Professional",
			label: previewCopy("Professional", "专业版"),
			description: previewCopy(
				"Ideal for growing teams and businesses.",
				"适合成长中的团队和企业。"
			),
		},
		{
			name: "Enterprise",
			label: previewCopy("Enterprise", "企业版"),
			description: previewCopy(
				"Advanced features for large organizations.",
				"为大型组织提供高级功能。"
			),
		},
	]);

	let plan = $state<(typeof plans)[number]["name"] | undefined>("Starter");
	const selectedPlan = $derived(plans.find((p) => p.name === plan));
</script>

<Example title="Subscription Plan">
	<Select.Root type="single" bind:value={plan}>
		<Select.Trigger class="h-auto! w-72">
			<Item.Root size="xs" class="w-full p-0">
				<Item.Content class="gap-0">
					<Item.Title>{selectedPlan?.label}</Item.Title>
					<Item.Description class="text-xs">
						{selectedPlan?.description ?? ""}
					</Item.Description>
				</Item.Content>
			</Item.Root>
		</Select.Trigger>
		<Select.Content>
			<Select.Group>
				{#each plans as p (p.name)}
					<Select.Item value={p.name}>
						<Item.Root size="xs" class="w-full p-0">
							<Item.Content class="gap-0">
								<Item.Title>{p.label}</Item.Title>
								<Item.Description class="text-xs">
									{p.description}
								</Item.Description>
							</Item.Content>
						</Item.Root>
					</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
</Example>
