<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<Tabs.Root value="home">
		<Tabs.List>
			<Tabs.Trigger value="home">{previewCopy("Home", "首页")}</Tabs.Trigger>
			<Tabs.Trigger value="settings">{previewCopy("Settings", "设置")}</Tabs.Trigger>
		</Tabs.List>
	</Tabs.Root>
</Example>
