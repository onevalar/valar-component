<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Spinner" class="max-w-fit">
	<div class="flex flex-wrap gap-2">
		<Badge>
			<Spinner data-icon="inline-start" />
			{previewCopy("Default", "默认")}
		</Badge>
		<Badge variant="secondary">
			<Spinner data-icon="inline-start" />
			{previewCopy("Secondary", "次要")}
		</Badge>
		<Badge variant="destructive">
			<Spinner data-icon="inline-start" />
			{previewCopy("Destructive", "危险操作")}
		</Badge>
		<Badge variant="outline">
			<Spinner data-icon="inline-start" />
			{previewCopy("Outline", "描边")}
		</Badge>
		<Badge variant="ghost">
			<Spinner data-icon="inline-start" />
			{previewCopy("Ghost", "无底色")}
		</Badge>
		<Badge variant="link">
			<Spinner data-icon="inline-start" />
			{previewCopy("Link", "链接")}
		</Badge>
	</div>
</Example>
