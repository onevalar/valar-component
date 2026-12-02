<script lang="ts">
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Muted Background Alt">
	<Empty.Root class="bg-muted/50">
		<Empty.Header>
			<Empty.Title>{previewCopy("404 - Not Found", "404 - 页面不存在")}</Empty.Title>
			<Empty.Description>
				{previewCopy(
					"The page you're looking for doesn't exist. Try searching for what you need below.",
					"找不到你要访问的页面。请在下方搜索所需内容。"
				)}
			</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<InputGroup.Root class="w-3/4">
				<InputGroup.Input placeholder={previewCopy("Try searching for pages...", "搜索页面…")} />
				<InputGroup.Addon>
					<IconPlaceholder
						lucide="CircleDashedIcon"
						tabler="IconCircleDashed"
						hugeicons="DashedLineCircleIcon"
						phosphor="CircleDashedIcon"
						remixicon="RiLoaderLine"
					/>
				</InputGroup.Addon>
				<InputGroup.Addon align="inline-end">
					<Kbd.Root>/</Kbd.Root>
				</InputGroup.Addon>
			</InputGroup.Root>
			<Empty.Description>
				{previewCopy("Need help?", "需要帮助？")}
				<a href="#/">{previewCopy("Contact support", "联系支持团队")}</a>
			</Empty.Description>
		</Empty.Content>
	</Empty.Root>
</Example>
