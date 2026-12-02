<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const basicItems = $derived([
		{ label: previewCopy("Option 1", "选项 1"), value: "option1" },
		{ label: previewCopy("Option 2", "选项 2"), value: "option2" },
		{ label: previewCopy("Option 3", "选项 3"), value: "option3" },
	]);
	const countryItems = $derived([
		{ label: previewCopy("United States", "美国"), value: "us" },
		{ label: previewCopy("United Kingdom", "英国"), value: "uk" },
		{ label: previewCopy("Canada", "加拿大"), value: "ca" },
	]);
	const timezoneItems = $derived([
		{ label: "UTC", value: "utc" },
		{ label: previewCopy("Eastern Time", "北美东部时间"), value: "est" },
		{ label: previewCopy("Pacific Time", "北美太平洋时间"), value: "pst" },
	]);
	const invalidItems = $derived([
		{ label: previewCopy("Option 1", "选项 1"), value: "option1" },
		{ label: previewCopy("Option 2", "选项 2"), value: "option2" },
		{ label: previewCopy("Option 3", "选项 3"), value: "option3" },
	]);
	const disabledItems = $derived([
		{ label: previewCopy("Option 1", "选项 1"), value: "option1" },
		{ label: previewCopy("Option 2", "选项 2"), value: "option2" },
		{ label: previewCopy("Option 3", "选项 3"), value: "option3" },
	]);

	let basicValue = $state<string | undefined>(undefined);
	let countryValue = $state<string | undefined>(undefined);
	let timezoneValue = $state<string | undefined>(undefined);
	let invalidValue = $state<string | undefined>(undefined);
	let disabledValue = $state<string | undefined>(undefined);

	const basicLabel = $derived(
		basicItems.find((item) => item.value === basicValue)?.label ??
			previewCopy("Choose an option", "选择一项")
	);
	const countryLabel = $derived(
		countryItems.find((item) => item.value === countryValue)?.label ??
			previewCopy("Select your country", "选择国家或地区")
	);
	const timezoneLabel = $derived(
		timezoneItems.find((item) => item.value === timezoneValue)?.label ??
			previewCopy("Select timezone", "选择时区")
	);
	const invalidLabel = $derived(
		invalidItems.find((item) => item.value === invalidValue)?.label ??
			previewCopy("This field has an error", "此字段有误")
	);
	const disabledLabel = $derived(
		disabledItems.find((item) => item.value === disabledValue)?.label ??
			previewCopy("Cannot select", "无法选择")
	);
</script>

<Example title="Select Fields">
	<Field.Group>
		<Field.Field>
			<Field.Label for="select-basic">{previewCopy("Basic Select", "基础选择框")}</Field.Label>
			<Select.Root type="single" bind:value={basicValue}>
				<Select.Trigger id="select-basic">{basicLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each basicItems as item (item.value)}
							<Select.Item value={item.value}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="select-country">{previewCopy("Country", "国家或地区")}</Field.Label>
			<Select.Root type="single" bind:value={countryValue}>
				<Select.Trigger id="select-country">{countryLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each countryItems as item (item.value)}
							<Select.Item value={item.value}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
			<Field.Description
				>{previewCopy(
					"Select the country where you currently reside.",
					"选择你当前居住的国家或地区。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="select-timezone">{previewCopy("Timezone", "时区")}</Field.Label>
			<Field.Description
				>{previewCopy(
					"Choose your local timezone for accurate scheduling.",
					"选择本地时区，以便准确安排日程。"
				)}</Field.Description
			>
			<Select.Root type="single" bind:value={timezoneValue}>
				<Select.Trigger id="select-timezone">{timezoneLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each timezoneItems as item (item.value)}
							<Select.Item value={item.value}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
		</Field.Field>
		<Field.Field data-invalid>
			<Field.Label for="select-invalid">{previewCopy("Invalid Select", "无效的选择框")}</Field.Label
			>
			<Select.Root type="single" bind:value={invalidValue}>
				<Select.Trigger id="select-invalid" aria-invalid>{invalidLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each invalidItems as item (item.value)}
							<Select.Item value={item.value}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
			<Field.Description
				>{previewCopy(
					"This field contains validation errors.",
					"此字段未通过验证。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled>
			<Field.Label for="select-disabled-field"
				>{previewCopy("Disabled Field", "已禁用的字段")}</Field.Label
			>
			<Select.Root type="single" bind:value={disabledValue} disabled>
				<Select.Trigger id="select-disabled-field">{disabledLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each disabledItems as item (item.value)}
							<Select.Item value={item.value}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
			<Field.Description
				>{previewCopy("This field is currently disabled.", "此字段目前已禁用。")}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
