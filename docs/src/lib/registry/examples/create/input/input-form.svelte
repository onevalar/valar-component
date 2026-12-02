<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const countryItems = $derived([
		{ label: previewCopy("United States", "美国"), value: "us" },
		{ label: previewCopy("United Kingdom", "英国"), value: "uk" },
		{ label: previewCopy("Canada", "加拿大"), value: "ca" },
	]);

	let country = $state("us");
	const countryLabel = $derived(
		countryItems.find((item) => item.value === country)?.label ??
			previewCopy("United States", "美国")
	);
</script>

<Example title="Form">
	<form class="w-full">
		<Field.Group>
			<Field.Field>
				<Field.Label for="form-name">{previewCopy("Name", "姓名")}</Field.Label>
				<Input.Root id="form-name" type="text" placeholder="John Doe" />
			</Field.Field>
			<Field.Field>
				<Field.Label for="form-email">{previewCopy("Email", "邮箱")}</Field.Label>
				<Input.Root id="form-email" type="email" placeholder="john@example.com" />
				<Field.Description
					>{previewCopy(
						"We'll never share your email with anyone.",
						"我们不会向任何人透露你的邮箱。"
					)}</Field.Description
				>
			</Field.Field>
			<div class="grid grid-cols-2 gap-4">
				<Field.Field>
					<Field.Label for="form-phone">{previewCopy("Phone", "电话")}</Field.Label>
					<Input.Root id="form-phone" type="tel" placeholder="+1 (555) 123-4567" />
				</Field.Field>
				<Field.Field>
					<Field.Label for="form-country">{previewCopy("Country", "国家或地区")}</Field.Label>
					<Select.Root type="single" bind:value={country}>
						<Select.Trigger id="form-country">
							{countryLabel}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="us">{previewCopy("United States", "美国")}</Select.Item>
							<Select.Item value="uk">{previewCopy("United Kingdom", "英国")}</Select.Item>
							<Select.Item value="ca">{previewCopy("Canada", "加拿大")}</Select.Item>
						</Select.Content>
					</Select.Root>
				</Field.Field>
			</div>
			<Field.Field>
				<Field.Label for="form-address">{previewCopy("Address", "地址")}</Field.Label>
				<Input.Root id="form-address" type="text" placeholder="123 Main St" />
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Button.Root type="button" variant="outline">{previewCopy("Cancel", "取消")}</Button.Root>
				<Button.Root type="submit">{previewCopy("Submit", "提交")}</Button.Root>
			</Field.Field>
		</Field.Group>
	</form>
</Example>
