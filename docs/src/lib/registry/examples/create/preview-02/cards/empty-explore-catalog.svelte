<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Content>
		<Empty.Root class="p-4">
			<Empty.Media variant="icon">
				<IconPlaceholder
					lucide="AudioLinesIcon"
					tabler="IconPlayerRecordFilled"
					hugeicons="AudioWave01Icon"
					phosphor="RecordIcon"
					remixicon="RiRecordCircleLine"
				/>
			</Empty.Media>
			<Empty.Header>
				<Empty.Title>{previewCopy("Explore Catalog", "浏览作品目录")}</Empty.Title>
				<Empty.Description>
					{previewCopy(
						"Check your ISRC codes, metadata, and visual assets before going live.",
						"上线前请核对 ISRC 编码、元数据和视觉素材。"
					)}
				</Empty.Description>
			</Empty.Header>
			<Empty.Content>
				<Button>{previewCopy("View Catalog", "查看作品目录")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
