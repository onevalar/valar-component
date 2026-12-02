<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Like">
	<ButtonGroup>
		<Button variant="outline">
			<IconPlaceholder
				lucide="HeartIcon"
				tabler="IconBell"
				hugeicons="Notification02Icon"
				phosphor="HeartIcon"
				remixicon="RiHeartLine"
				data-icon="inline-start"
			/>
			{previewCopy("Like", "点赞")}
		</Button>
		<Button variant="outline">{previewCopy("1.2K", "1,200")}</Button>
	</ButtonGroup>
</Example>
