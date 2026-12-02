<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Progress Bar">
	<div class="flex w-full flex-col gap-4">
		<Progress aria-label={previewCopy("Upload progress", "上传进度")} value={0} />
		<Progress aria-label={previewCopy("Upload progress", "上传进度")} value={25} class="w-full" />
		<Progress aria-label={previewCopy("Upload progress", "上传进度")} value={50} />
		<Progress aria-label={previewCopy("Upload progress", "上传进度")} value={75} />
		<Progress aria-label={previewCopy("Upload progress", "上传进度")} value={100} />
	</div>
</Example>
