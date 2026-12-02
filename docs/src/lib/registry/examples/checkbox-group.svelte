<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox, CheckboxGroup } from "$lib/registry/ui/checkbox/index.js";

	const defaultCopy = {
		showTheseItemsOnTheDesktop: "Show these items on the desktop:",
		selectTheItemsYouWantTo: "Select the items you want to show on the desktop.",
		hardDisks: "Hard disks",
		externalDisks: "External disks",
		cdsDvdsAndIpods: "CDs, DVDs, and iPods",
		connectedServers: "Connected servers",
		resetDesktopOptions: "Reset desktop options",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<form onsubmit={(event) => event.preventDefault()}>
	<Field.Set>
		<Field.Legend id="finder-pref-options" variant="label"
			>{copy.showTheseItemsOnTheDesktop}</Field.Legend
		>
		<Field.Description>{copy.selectTheItemsYouWantTo}</Field.Description>
		<CheckboxGroup
			aria-labelledby="finder-pref-options"
			name="desktop-items"
			defaultValue={["hard-disks", "external-disks"]}
			required
			class="flex flex-col gap-3"
		>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-hard-disks-ljj-checkbox" value="hard-disks" />
				<Field.Label for="finder-pref-9k2-hard-disks-ljj-checkbox" class="font-normal">
					{copy.hardDisks}
				</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-external-disks-1yg-checkbox" value="external-disks" />
				<Field.Label for="finder-pref-9k2-external-disks-1yg-checkbox" class="font-normal">
					{copy.externalDisks}
				</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-cds-dvds-fzt-checkbox" value="discs" />
				<Field.Label for="finder-pref-9k2-cds-dvds-fzt-checkbox" class="font-normal">
					{copy.cdsDvdsAndIpods}
				</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-connected-servers-6l2-checkbox" value="servers" />
				<Field.Label for="finder-pref-9k2-connected-servers-6l2-checkbox" class="font-normal">
					{copy.connectedServers}
				</Field.Label>
			</Field.Field>
		</CheckboxGroup>
		<Button type="reset" variant="outline" size="sm" class="self-start"
			>{copy.resetDesktopOptions}</Button
		>
	</Field.Set>
</form>
