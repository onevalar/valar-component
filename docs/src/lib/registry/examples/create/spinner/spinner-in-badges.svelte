<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Badges" class="items-center justify-center">
	<div class="flex flex-wrap items-center justify-center gap-4">
		<Badge>
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Badge", "徽标")}
		</Badge>
		<Badge variant="secondary">
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Badge", "徽标")}
		</Badge>
		<Badge variant="destructive">
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Badge", "徽标")}
		</Badge>
		<Badge variant="outline">
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Badge", "徽标")}
		</Badge>
	</div>
</Example>
