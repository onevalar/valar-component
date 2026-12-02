<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Kbd } from "$lib/registry/ui/kbd/index.js";
</script>

<Card.Root>
	<Card.Content>
		<Empty.Root class="h-72">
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
							lucide="SearchIcon"
							tabler="IconSearch"
							hugeicons="Search01Icon"
							phosphor="MagnifyingGlassIcon"
							remixicon="RiSearchLine"
						/>
					</InputGroup.Addon>
					<InputGroup.Addon align="inline-end">
						<Kbd>/</Kbd>
					</InputGroup.Addon>
				</InputGroup.Root>
				<Button variant="link">{previewCopy("Go to homepage", "返回首页")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
