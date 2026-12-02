<script lang="ts">
	import * as Resizable from "$lib/registry/ui/resizable/index.js";

	let { header = "Header", content = "Content" } = $props();
</script>

<Resizable.PaneGroup direction="vertical" class="min-h-[200px] max-w-sm rounded-lg border">
	<Resizable.Pane defaultSize={25}>
		<div class="flex h-full items-center justify-center p-6">
			<span class="font-semibold">{header}</span>
		</div>
	</Resizable.Pane>
	<Resizable.Handle />
	<Resizable.Pane defaultSize={75}>
		<div class="flex h-full items-center justify-center p-6">
			<span class="font-semibold">{content}</span>
		</div>
	</Resizable.Pane>
</Resizable.PaneGroup>
