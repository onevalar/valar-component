<script lang="ts">
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Separator" class="gap-8">
	<Marker.Root variant="separator">
		<Marker.Content>{previewCopy("Worked for 42s", "用时 42 秒")}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator" role="status">
		<Marker.Icon>
			<Spinner />
		</Marker.Icon>
		<Marker.Content>{previewCopy("Compacting conversation", "正在压缩对话")}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator" role="status">
		<Marker.Content class="shimmer"
			>{previewCopy("Reading 4 files", "正在读取 4 个文件")}</Marker.Content
		>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Icon>
			<IconPlaceholder
				lucide="CheckIcon"
				tabler="IconCheck"
				hugeicons="Tick02Icon"
				phosphor="CheckIcon"
				remixicon="RiCheckLine"
			/>
		</Marker.Icon>
		<Marker.Content>{previewCopy("Conversation compacted", "已压缩对话")}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Content>
			{previewCopy("With a", "附有")}
			<a href="#/">{previewCopy("link to learn more", "了解详情的链接")}</a>
		</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Content>
			<Button variant="outline">
				<IconPlaceholder
					lucide="GitBranchIcon"
					tabler="IconGitBranch"
					hugeicons="GitBranchIcon"
					phosphor="GitBranchIcon"
					remixicon="RiGitBranchLine"
				/>
				{previewCopy("Button", "按钮")}
			</Button>
		</Marker.Content>
	</Marker.Root>
</Example>
