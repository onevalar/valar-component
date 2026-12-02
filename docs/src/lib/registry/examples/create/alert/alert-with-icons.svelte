<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icons">
	<div class="mx-auto flex w-full max-w-lg flex-col gap-4">
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title>
				{previewCopy("Let's try one with icon, title and a", "试试包含图标、标题和")}
				<a href="#/">{previewCopy("link", "链接")}</a>.
			</Alert.Title>
		</Alert.Root>
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Description>
				{previewCopy(
					"This one has an icon and a description only. No title.",
					"这条提示只有图标和说明，没有标题。"
				)}
				<a href="#/">{previewCopy("But it has a link", "但包含一个链接")}</a>
				{previewCopy("and a", "和")} <a href="#/">{previewCopy("second link", "另一个链接")}</a>.
			</Alert.Description>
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
				>{previewCopy("Success! Your changes have been saved", "成功！更改已保存")}</Alert.Title
			>
			<Alert.Description
				>{previewCopy(
					"This is an alert with icon, title and description.",
					"这是一条包含图标、标题和说明的提示。"
				)}</Alert.Description
			>
		</Alert.Root>
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title>
				{previewCopy(
					"This is a very long alert title that demonstrates how the component handles extended text content and potentially wraps across multiple lines",
					"这是一段较长的提示标题，用于展示组件如何处理长文本，以及文字在宽度不足时如何换行"
				)}
			</Alert.Title>
		</Alert.Root>
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Description>
				{previewCopy(
					"This is a very long alert description that demonstrates how the component handles extended text content and potentially wraps across multiple lines",
					"这是一段较长的提示说明，用于展示组件如何处理大量文字内容，以及这些文字如何在多行之间自然换行"
				)}
			</Alert.Description>
		</Alert.Root>
		<Alert.Root>
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title>
				{previewCopy(
					"This is an extremely long alert title that spans multiple lines to demonstrate how the component handles very lengthy headings while maintaining readability and proper text wrapping behavior",
					"这是一段跨越多行的超长提示标题，用于展示组件如何在处理特别长的标题时，仍保持良好的可读性和恰当的换行效果"
				)}
			</Alert.Title>
			<Alert.Description>
				{previewCopy(
					"This is an equally long description that contains detailed information about the alert. It shows how the component can accommodate extensive content while preserving proper spacing, alignment, and readability across different screen sizes and viewport widths. This helps ensure the user experience remains consistent regardless of the content length.",
					"这段同样很长的说明详细介绍了这条提示。它展示了组件如何容纳大段内容，并在不同屏幕尺寸和视口宽度下保持合适的间距、对齐方式和可读性。无论文字有多长，用户都能以一致的方式阅读和理解提示信息。"
				)}
			</Alert.Description>
		</Alert.Root>
	</div>
</Example>
