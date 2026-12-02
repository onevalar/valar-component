<script lang="ts">
	import { toast } from "svelte-sonner";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Description" class="items-center justify-center">
	<Button
		onclick={() =>
			toast(previewCopy("Event has been created", "日程已创建"), {
				description: previewCopy("Monday, January 3rd at 6:00pm", "1 月 3 日（周一）18:00"),
			})}
		variant="outline"
		class="w-fit"
	>
		{previewCopy("Show Toast", "显示通知")}
	</Button>
</Example>
