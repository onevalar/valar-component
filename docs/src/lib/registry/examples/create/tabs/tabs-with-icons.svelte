<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icons">
	<Tabs.Root value="preview">
		<Tabs.List>
			<Tabs.Trigger value="preview">
				<IconPlaceholder
					lucide="AppWindowIcon"
					tabler="IconAppWindow"
					hugeicons="CursorInWindowIcon"
					phosphor="AppWindowIcon"
					remixicon="RiWindowLine"
				/>
				{previewCopy("Preview", "预览")}
			</Tabs.Trigger>
			<Tabs.Trigger value="code">
				<IconPlaceholder
					lucide="CodeIcon"
					tabler="IconCode"
					hugeicons="CodeIcon"
					phosphor="CodeIcon"
					remixicon="RiCodeLine"
				/>
				{previewCopy("Code", "代码")}
			</Tabs.Trigger>
		</Tabs.List>
	</Tabs.Root>
</Example>
