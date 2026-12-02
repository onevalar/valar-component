<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Description">
	<Field.Label for="switch-focus-mode">
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Title>{previewCopy("Share across devices", "跨设备共享")}</Field.Title>
				<Field.Description>
					{previewCopy(
						"Focus is shared across devices, and turns off when you leave the app.",
						"专注模式会在设备间共享，并在离开应用时关闭。"
					)}
				</Field.Description>
			</Field.Content>
			<Switch id="switch-focus-mode" />
		</Field.Field>
	</Field.Label>
</Example>
