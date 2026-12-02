<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Variants">
	<div class="flex flex-wrap gap-2">
		<Badge>{previewCopy("Default", "默认")}</Badge>
		<Badge variant="secondary">{previewCopy("Secondary", "次要")}</Badge>
		<Badge variant="destructive">{previewCopy("Destructive", "危险操作")}</Badge>
		<Badge variant="outline">{previewCopy("Outline", "描边")}</Badge>
		<Badge variant="ghost">{previewCopy("Ghost", "无底色")}</Badge>
		<Badge variant="link">{previewCopy("Link", "链接")}</Badge>
	</div>
</Example>
