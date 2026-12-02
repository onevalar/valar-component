<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Content>
		<Empty.Root class="h-48">
			<Empty.Header>
				<Empty.Title>{previewCopy("Get alerted for anomalies", "接收异常提醒")}</Empty.Title>
				<Empty.Description>
					{previewCopy(
						"Automatically monitor your projects for anomalies and get notified.",
						"自动监控项目，在出现异常时接收通知。"
					)}
				</Empty.Description>
			</Empty.Header>
			<Empty.Content>
				<Button>{previewCopy("Upgrade to Observability Plus", "升级到 Observability Plus")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
