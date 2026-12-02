<script lang="ts">
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Border" class="gap-3">
	<Marker.Root variant="border">
		<Marker.Icon>
			<IconPlaceholder
				lucide="GitBranchIcon"
				tabler="IconGitBranch"
				hugeicons="GitBranchIcon"
				phosphor="GitBranchIcon"
				remixicon="RiGitBranchLine"
			/>
		</Marker.Icon>
		<Marker.Content
			>{previewCopy("Switched to release-candidate", "已切换至 release-candidate")}</Marker.Content
		>
	</Marker.Root>
	<Marker.Root variant="border">
		<Marker.Icon>
			<IconPlaceholder
				lucide="SearchIcon"
				tabler="IconSearch"
				hugeicons="Search01Icon"
				phosphor="MagnifyingGlassIcon"
				remixicon="RiSearchLine"
			/>
		</Marker.Icon>
		<Marker.Content>{previewCopy("Reviewed 8 related files", "已审阅 8 个相关文件")}</Marker.Content
		>
	</Marker.Root>
	<Marker.Root variant="border">
		<Marker.Icon>
			<IconPlaceholder
				lucide="FileTextIcon"
				tabler="IconFileDescription"
				hugeicons="File01Icon"
				phosphor="FileTextIcon"
				remixicon="RiFileTextLine"
			/>
		</Marker.Icon>
		<Marker.Content>{previewCopy("Opened implementation notes", "已打开实现说明")}</Marker.Content>
	</Marker.Root>
</Example>
