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
					lucide="PlusIcon"
					tabler="IconPlus"
					hugeicons="Add01Icon"
					phosphor="PlusIcon"
					remixicon="RiAddLine"
				/>
			</Empty.Media>
			<Empty.Header>
				<Empty.Title>{previewCopy("Distribute Track", "发行曲目")}</Empty.Title>
				<Empty.Description>
					{previewCopy(
						"Upload your first master to start reaching listeners on Spotify, Apple Music, and more.",
						"上传第一份母带，让 Spotify、Apple Music 等平台的听众听到你的作品。"
					)}
				</Empty.Description>
			</Empty.Header>
			<Empty.Content>
				<Button>{previewCopy("Create Release", "创建发行作品")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
