<script lang="ts">
	import DotsVerticalIcon from "@tabler/icons-svelte/icons/dots-vertical";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { copy } from "../../copy.js";
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class="flex size-8 text-muted-foreground data-[state=open]:bg-muted">
		{#snippet child({ props })}
			<Button variant="ghost" size="icon" {...props}>
				<DotsVerticalIcon />
				<span class="sr-only">{copy("Open menu", "打开菜单")}</span>
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end" class="w-32">
		<DropdownMenu.Item>{copy("Edit", "编辑")}</DropdownMenu.Item>
		<DropdownMenu.Item>{copy("Make a copy", "创建副本")}</DropdownMenu.Item>
		<DropdownMenu.Item>{copy("Favorite", "收藏")}</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item variant="destructive">{copy("Delete", "删除")}</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
