<script lang="ts">
	import * as Checkbox from "$lib/registry/ui/checkbox/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Group">
	<Field.Field>
		<Field.Label
			>{previewCopy("Show these items on the desktop:", "在桌面上显示以下项目：")}</Field.Label
		>
		<Field.Field orientation="horizontal">
			<Checkbox.Root id="finder-pref-9k2-hard-disks-ljj" />
			<Field.Label for="finder-pref-9k2-hard-disks-ljj" class="font-normal"
				>{previewCopy("Hard disks", "硬盘")}</Field.Label
			>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Checkbox.Root id="finder-pref-9k2-external-disks-1yg" />
			<Field.Label for="finder-pref-9k2-external-disks-1yg" class="font-normal">
				{previewCopy("External disks", "外置磁盘")}
			</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Checkbox.Root id="finder-pref-9k2-cds-dvds-fzt" />
			<Field.Label for="finder-pref-9k2-cds-dvds-fzt" class="font-normal">
				{previewCopy("CDs, DVDs, and iPods", "CD、DVD 和 iPod")}
			</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Checkbox.Root id="finder-pref-9k2-connected-servers-6l2" />
			<Field.Label for="finder-pref-9k2-connected-servers-6l2" class="font-normal">
				{previewCopy("Connected servers", "已连接的服务器")}
			</Field.Label>
		</Field.Field>
	</Field.Field>
</Example>
