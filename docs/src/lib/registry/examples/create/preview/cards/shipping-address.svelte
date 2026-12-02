<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const states = [
		{
			value: "CA",
			get label() {
				return previewCopy("California", "加利福尼亚州");
			},
		},
		{
			value: "NY",
			get label() {
				return previewCopy("New York", "纽约州");
			},
		},
		{
			value: "TX",
			get label() {
				return previewCopy("Texas", "得克萨斯州");
			},
		},
	];

	const countries = [
		{
			value: "US",
			get label() {
				return previewCopy("United States", "美国");
			},
		},
		{
			value: "CA",
			get label() {
				return previewCopy("Canada", "加拿大");
			},
		},
		{
			value: "UK",
			get label() {
				return previewCopy("United Kingdom", "英国");
			},
		},
	];

	let selectedState = $state(states[0].value);
	let selectedCountry = $state(countries[0].value);
	let saveDefault = $state(true);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Shipping Address", "收货地址")}</Card.Title>
		<Card.Description>{previewCopy("Where should we deliver?", "要配送到哪里？")}</Card.Description>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="shipping-street">{previewCopy("Street address", "街道地址")}</Field.Label>
				<Input id="shipping-street" placeholder={previewCopy("123 Main Street", "主街 123 号")} />
			</Field.Field>
			<Field.Field>
				<Field.Label for="shipping-apt">{previewCopy("Apt / Suite", "公寓 / 单元")}</Field.Label>
				<Input id="shipping-apt" placeholder={previewCopy("Apt 4B", "4B 室")} />
			</Field.Field>
			<Field.Group class="grid grid-cols-2">
				<Field.Field>
					<Field.Label for="shipping-city">{previewCopy("City", "城市")}</Field.Label>
					<Input id="shipping-city" placeholder={previewCopy("San Francisco", "旧金山")} />
				</Field.Field>
				<Field.Field>
					<Field.Label for="shipping-state">{previewCopy("State", "州")}</Field.Label>
					<Select.Root type="single" bind:value={selectedState}>
						<Select.Trigger id="shipping-state" class="w-full">
							{states.find((s) => s.value === selectedState)?.label ??
								previewCopy("Select State", "选择州")}
						</Select.Trigger>
						<Select.Content>
							{#each states as state (state.value)}
								<Select.Item value={state.value}>{state.label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</Field.Field>
			</Field.Group>
			<Field.Group class="grid grid-cols-2">
				<Field.Field>
					<Field.Label for="shipping-zip">{previewCopy("ZIP Code", "邮政编码")}</Field.Label>
					<Input id="shipping-zip" placeholder="94102" />
				</Field.Field>
				<Field.Field>
					<Field.Label for="shipping-country">{previewCopy("Country", "国家")}</Field.Label>
					<Select.Root type="single" bind:value={selectedCountry}>
						<Select.Trigger id="shipping-country" class="w-full">
							{countries.find((c) => c.value === selectedCountry)?.label ??
								previewCopy("Select Country", "选择国家")}
						</Select.Trigger>
						<Select.Content>
							{#each countries as country (country.value)}
								<Select.Item value={country.value}>{country.label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</Field.Field>
			</Field.Group>
			<Field.Field orientation="horizontal">
				<Checkbox id="shipping-save" bind:checked={saveDefault} />
				<Field.Label for="shipping-save" class="font-normal"
					>{previewCopy("Save as default address", "设为默认地址")}</Field.Label
				>
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer>
		<Button variant="outline" size="sm">{previewCopy("Cancel", "取消")}</Button>
		<Button size="sm" class="ml-auto">{previewCopy("Save Address", "保存地址")}</Button>
	</Card.Footer>
</Card.Root>
