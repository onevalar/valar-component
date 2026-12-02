<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
</script>

<Card.Root>
	<Card.Content class="p-0">
		<Empty.Root class="p-4">
			<Empty.Header>
				<Empty.Media variant="icon">
					<Spinner aria-label={previewCopy("Syncing", "同步中")} />
				</Empty.Media>
				<Empty.Title>{previewCopy("Syncing your accounts", "正在同步账户")}</Empty.Title>
				<Empty.Description>
					{previewCopy(
						"We're pulling in your latest transactions. This usually takes a few seconds.",
						"正在获取最新交易记录，通常只需几秒钟。"
					)}
				</Empty.Description>
			</Empty.Header>
			<Empty.Content>
				<Button variant="outline">{previewCopy("Cancel", "取消")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
