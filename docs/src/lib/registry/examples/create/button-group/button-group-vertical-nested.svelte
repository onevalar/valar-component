<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Vertical Nested">
	<ButtonGroup
		orientation="vertical"
		aria-label={previewCopy("Design tools palette", "设计工具面板")}
	>
		<ButtonGroup orientation="vertical">
			<Button aria-label={previewCopy("Search", "搜索")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="SearchIcon"
					tabler="IconSearch"
					hugeicons="Search01Icon"
					phosphor="MagnifyingGlassIcon"
					remixicon="RiSearchLine"
				/>
			</Button>
			<Button aria-label={previewCopy("Copy", "复制")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="CopyIcon"
					tabler="IconCopy"
					hugeicons="Copy01Icon"
					phosphor="CopyIcon"
					remixicon="RiFileCopyLine"
				/>
			</Button>
			<Button aria-label={previewCopy("Share", "分享")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="ShareIcon"
					tabler="IconShare"
					hugeicons="Share03Icon"
					phosphor="ShareIcon"
					remixicon="RiShareLine"
				/>
			</Button>
		</ButtonGroup>
		<ButtonGroup orientation="vertical">
			<Button aria-label={previewCopy("Flip horizontal", "水平翻转")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="FlipHorizontalIcon"
					tabler="IconFlipHorizontal"
					hugeicons="FlipHorizontalIcon"
					phosphor="ArrowsHorizontalIcon"
					remixicon="RiFlipHorizontalLine"
				/>
			</Button>
			<Button aria-label={previewCopy("Flip vertical", "垂直翻转")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="FlipVerticalIcon"
					tabler="IconFlipVertical"
					hugeicons="FlipVerticalIcon"
					phosphor="ArrowsVerticalIcon"
					remixicon="RiFlipVerticalLine"
				/>
			</Button>
			<Button aria-label={previewCopy("Rotate", "旋转")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="RotateCwIcon"
					tabler="IconRotateClockwise2"
					hugeicons="Rotate01Icon"
					phosphor="ArrowClockwiseIcon"
					remixicon="RiRefreshLine"
				/>
			</Button>
		</ButtonGroup>
		<ButtonGroup>
			<Button aria-label={previewCopy("Delete", "删除")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="TrashIcon"
					tabler="IconTrash"
					hugeicons="Delete02Icon"
					phosphor="TrashIcon"
					remixicon="RiDeleteBinLine"
				/>
			</Button>
		</ButtonGroup>
	</ButtonGroup>
</Example>
