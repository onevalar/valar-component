<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("File Upload", "文件上传")}</Card.Title>
		<Card.Description>{previewCopy("Drag and drop or browse", "拖放或浏览文件")}</Card.Description>
	</Card.Header>
	<Card.Content>
		<Empty.Root class="border">
			<Empty.Header>
				<Empty.Media variant="icon">
					<IconPlaceholder
						lucide="UploadCloudIcon"
						tabler="IconCloudUpload"
						hugeicons="CloudUploadIcon"
						phosphor="CloudArrowUpIcon"
						remixicon="RiUploadCloudLine"
					/>
				</Empty.Media>
				<Empty.Title>{previewCopy("Upload files", "上传文件")}</Empty.Title>
				<Empty.Description
					>{previewCopy(
						"PNG, JPG, PDF up to 10MB",
						"支持 PNG、JPG、PDF，最大 10 MB"
					)}</Empty.Description
				>
			</Empty.Header>
			<Empty.Content>
				<Button>{previewCopy("Browse Files", "浏览文件")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
