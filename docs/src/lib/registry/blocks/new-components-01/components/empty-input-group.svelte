<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Title>{chinese ? "404 - 未找到页面" : "404 - Not Found"}</Empty.Title>
		<Empty.Description>
			{chinese
				? "你要找的页面不存在。请在下方搜索所需内容。"
				: "The page you're looking for doesn't exist. Try searching for what you need below."}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<InputGroup.Root class="sm:w-3/4">
			<InputGroup.Input placeholder={chinese ? "尝试搜索页面…" : "Try searching for pages..."} />
			<InputGroup.Addon>
				<SearchIcon />
			</InputGroup.Addon>
			<InputGroup.Addon align="inline-end">
				<Kbd.Root>/</Kbd.Root>
			</InputGroup.Addon>
		</InputGroup.Root>
		<Empty.Description>
			{chinese ? "需要帮助？" : "Need help?"}
			<a href="#/">{chinese ? "联系支持" : "Contact support"}</a>
		</Empty.Description>
	</Empty.Content>
</Empty.Root>
