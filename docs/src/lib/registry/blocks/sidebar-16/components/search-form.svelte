<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import type { WithElementRef } from "$lib/utils.js";
	import type { HTMLFormAttributes } from "svelte/elements";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: WithElementRef<HTMLFormAttributes> & { chinese?: boolean } = $props();
</script>

<form {...restProps} bind:this={ref}>
	<div class="relative">
		<Label for="search" class="sr-only">{chinese ? "搜索" : "Search"}</Label>
		<Sidebar.Input
			id="search"
			placeholder={chinese ? "输入以搜索…" : "Type to search..."}
			class="h-8 ps-7"
		/>
		<SearchIcon
			class="pointer-events-none absolute start-2 top-1/2 size-4 -translate-y-1/2 opacity-50 select-none"
		/>
	</div>
</form>
