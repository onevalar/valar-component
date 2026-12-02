<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";

	const defaultCopy = {
		showTheseItemsOnTheDesktop: "Show these items on the desktop",
		selectTheItemsYouWantTo: "Select the items you want to show on the desktop.",
		hardDisks: "Hard disks",
		externalDisks: "External disks",
		cdsDvdsAndIpods: "CDs, DVDs, and iPods",
		connectedServers: "Connected servers",
		syncDesktopDocumentsFolders: "Sync Desktop & Documents folders",
		yourDesktopDocumentsFoldersAreBeing:
			"Your Desktop & Documents folders are being synced with iCloud Drive. You can access them from other devices.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Group class="w-full max-w-xs">
	<Field.Set>
		<Field.Legend variant="label">{copy.showTheseItemsOnTheDesktop}</Field.Legend>
		<Field.Description>{copy.selectTheItemsYouWantTo}</Field.Description>
		<Field.Group class="gap-3">
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-hard-disks-ljj" />
				<Field.Label for="finder-pref-9k2-hard-disks-ljj" class="font-normal">
					{copy.hardDisks}
				</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-external-disks-1yg" />
				<Field.Label for="finder-pref-9k2-external-disks-1yg" class="font-normal">
					{copy.externalDisks}
				</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-cds-dvds-fzt" />
				<Field.Label for="finder-pref-9k2-cds-dvds-fzt" class="font-normal">
					{copy.cdsDvdsAndIpods}
				</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="finder-pref-9k2-connected-servers-6l2" />
				<Field.Label for="finder-pref-9k2-connected-servers-6l2" class="font-normal">
					{copy.connectedServers}
				</Field.Label>
			</Field.Field>
		</Field.Group>
	</Field.Set>
	<Field.Separator />
	<Field.Field orientation="horizontal">
		<Checkbox id="finder-pref-9k2-sync-folders-nep" checked />
		<Field.Content>
			<Field.Label for="finder-pref-9k2-sync-folders-nep">
				{copy.syncDesktopDocumentsFolders}
			</Field.Label>
			<Field.Description>
				{copy.yourDesktopDocumentsFoldersAreBeing}
			</Field.Description>
		</Field.Content>
	</Field.Field>
</Field.Group>
