<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Horizontal">
	<div class="flex max-w-sm flex-col gap-4 text-sm">
		<div class="flex flex-col gap-1.5">
			<div class="leading-none font-medium">Valar Svelte</div>
			<div class="text-muted-foreground">
				{previewCopy("The Foundation for your Design System", "设计系统的基础")}
			</div>
		</div>
		<Separator />
		<div>
			{previewCopy(
				"A set of beautifully designed components that you can customize, extend, and build on.",
				"一套可自定义、扩展并用于构建应用的组件。"
			)}
		</div>
	</div>
</Example>
