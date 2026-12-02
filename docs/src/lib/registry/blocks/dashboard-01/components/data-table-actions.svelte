<script lang="ts">
	import DotsVerticalIcon from "@tabler/icons-svelte/icons/dots-vertical";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class="flex size-8 text-muted-foreground data-[state=open]:bg-muted">
		{#snippet child({ props })}
			<Button variant="ghost" size="icon" {...props}>
				<DotsVerticalIcon />
				<span class="sr-only">{chinese ? "打开菜单" : "Open menu"}</span>
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end" class="w-32">
		<DropdownMenu.Item>{chinese ? "编辑" : "Edit"}</DropdownMenu.Item>
		<DropdownMenu.Item>{chinese ? "创建副本" : "Make a copy"}</DropdownMenu.Item>
		<DropdownMenu.Item>{chinese ? "收藏" : "Favorite"}</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item variant="destructive">{chinese ? "删除" : "Delete"}</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
