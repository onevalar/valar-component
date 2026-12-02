<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Long Text">
	<div class="flex flex-wrap gap-2">
		<Badge variant="secondary"
			>{previewCopy(
				"A badge with a lot of text to see how it wraps",
				"这枚徽标的文字比较长，可以用来查看换行效果"
			)}</Badge
		>
	</div>
</Example>
