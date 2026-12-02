<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Actions">
	<div class="mx-auto flex w-full max-w-lg flex-col gap-4">
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title
				>{previewCopy(
					"The selected emails have been marked as spam.",
					"所选邮件已标记为垃圾邮件。"
				)}</Alert.Title
			>
			<Alert.Action>
				<Button size="xs">{previewCopy("Undo", "撤销")}</Button>
			</Alert.Action>
		</Alert.Root>
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title
				>{previewCopy(
					"The selected emails have been marked as spam.",
					"所选邮件已标记为垃圾邮件。"
				)}</Alert.Title
			>
			<Alert.Description>
				{previewCopy(
					"This is a very long alert title that demonstrates how the component handles extended text content.",
					"这是一段较长的提示标题，用于展示组件如何处理较多的文字内容。"
				)}
			</Alert.Description>
			<Alert.Action>
				<Badge variant="secondary">{previewCopy("Badge", "徽标")}</Badge>
			</Alert.Action>
		</Alert.Root>
	</div>
</Example>
