<script lang="ts">
	import * as Resizable from "$lib/registry/ui/resizable/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Handle">
	<Resizable.PaneGroup direction="horizontal" class="min-h-[200px] rounded-lg border">
		<Resizable.Pane defaultSize={25}>
			<div class="flex h-full items-center justify-center p-6">
				<span class="font-semibold">{previewCopy("Sidebar", "侧边栏")}</span>
			</div>
		</Resizable.Pane>
		<Resizable.Handle withHandle />
		<Resizable.Pane defaultSize={75}>
			<div class="flex h-full items-center justify-center p-6">
				<span class="font-semibold">{previewCopy("Content", "内容")}</span>
			</div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</Example>
