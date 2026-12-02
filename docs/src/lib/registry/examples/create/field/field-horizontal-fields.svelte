<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import * as Textarea from "$lib/registry/ui/textarea/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const basicItems = $derived([
		{ label: previewCopy("Select a fruit", "选择水果"), value: undefined },
		{ label: previewCopy("Apple", "苹果"), value: "apple" },
		{ label: previewCopy("Banana", "香蕉"), value: "banana" },
		{ label: previewCopy("Orange", "橙子"), value: "orange" },
	]);

	let fruitValue = $state<string | undefined>(undefined);
	const fruitLabel = $derived(
		basicItems.find((item) => item.value === fruitValue)?.label ??
			previewCopy("Select a fruit", "选择水果")
	);
</script>

<Example title="Horizontal Fields">
	<Field.Group class="**:data-[slot=field-content]:min-w-48">
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="horizontal-input">{previewCopy("Username", "用户名")}</Field.Label>
				<Field.Description
					>{previewCopy(
						"Enter your preferred username.",
						"输入你想使用的用户名。"
					)}</Field.Description
				>
			</Field.Content>
			<Input.Root id="horizontal-input" placeholder="johndoe" />
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="horizontal-textarea">{previewCopy("Bio", "个人简介")}</Field.Label>
				<Field.Description
					>{previewCopy(
						"Write a short description about yourself.",
						"简单介绍一下自己。"
					)}</Field.Description
				>
			</Field.Content>
			<Textarea.Root
				id="horizontal-textarea"
				placeholder={previewCopy("Tell us about yourself...", "介绍一下自己…")}
			/>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="horizontal-switch"
					>{previewCopy("Email Notifications", "邮件通知")}</Field.Label
				>
				<Field.Description
					>{previewCopy(
						"Receive email updates about your account.",
						"通过邮件接收账户动态。"
					)}</Field.Description
				>
			</Field.Content>
			<Switch id="horizontal-switch" />
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="horizontal-select"
					>{previewCopy("Favorite Fruit", "最喜欢的水果")}</Field.Label
				>
				<Field.Description
					>{previewCopy("Choose your favorite fruit.", "选择你最喜欢的水果。")}</Field.Description
				>
			</Field.Content>
			<Select.Root type="single" bind:value={fruitValue}>
				<Select.Trigger id="horizontal-select">{fruitLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each basicItems.filter((i) => i.value !== undefined) as item (item.value)}
							<Select.Item value={item.value!}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="horizontal-native-select"
					>{previewCopy("Country", "国家或地区")}</Field.Label
				>
				<Field.Description
					>{previewCopy("Select your country.", "选择你所在的国家或地区。")}</Field.Description
				>
			</Field.Content>
			<NativeSelect.Root id="horizontal-native-select">
				<NativeSelect.Option value=""
					>{previewCopy("Select a country", "选择国家或地区")}</NativeSelect.Option
				>
				<NativeSelect.Option value="us">{previewCopy("United States", "美国")}</NativeSelect.Option>
				<NativeSelect.Option value="uk">{previewCopy("United Kingdom", "英国")}</NativeSelect.Option
				>
				<NativeSelect.Option value="ca">{previewCopy("Canada", "加拿大")}</NativeSelect.Option>
			</NativeSelect.Root>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="horizontal-slider">{previewCopy("Volume", "音量")}</Field.Label>
				<Field.Description
					>{previewCopy("Adjust the volume level.", "调节音量大小。")}</Field.Description
				>
			</Field.Content>
			<Slider type="single" id="horizontal-slider" value={50} max={100} />
		</Field.Field>
	</Field.Group>
</Example>
