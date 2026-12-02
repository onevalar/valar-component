<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";

	const defaultCopy = {
		department: "Department",
		chooseDepartment: "Choose department",
		selectYourDepartmentOrAreaOf: "Select your department or area of work.",
		engineering: "Engineering",
		design: "Design",
		marketing: "Marketing",
		sales: "Sales",
		customerSupport: "Customer Support",
		humanResources: "Human Resources",
		finance: "Finance",
		operations: "Operations",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const items = $derived([
		{ label: copy.engineering, value: "engineering" },
		{ label: copy.design, value: "design" },
		{ label: copy.marketing, value: "marketing" },
		{ label: copy.sales, value: "sales" },
		{ label: copy.customerSupport, value: "support" },
		{ label: copy.humanResources, value: "hr" },
		{ label: copy.finance, value: "finance" },
		{ label: copy.operations, value: "operations" },
	]);

	let value = $state("");
</script>

<Field.Field class="w-full max-w-xs">
	<Field.Label for="department">{copy.department}</Field.Label>
	<Select.Root type="single" {items} bind:value>
		<Select.Trigger id="department">
			<Select.Value placeholder={copy.chooseDepartment} />
		</Select.Trigger>
		<Select.Content>
			<Select.Group>
				{#each items as item (item.value)}
					<Select.Item value={item.value} label={item.label}>
						{item.label}
					</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
	<Field.Description>{copy.selectYourDepartmentOrAreaOf}</Field.Description>
</Field.Field>
