<script lang="ts" module>
	import ArrowDownIcon from "@lucide/svelte/icons/arrow-down";
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import BellIcon from "@lucide/svelte/icons/bell";
	import ChartLineIcon from "@lucide/svelte/icons/chart-line";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import CornerUpLeftIcon from "@lucide/svelte/icons/corner-up-left";
	import CornerUpRightIcon from "@lucide/svelte/icons/corner-up-right";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import LinkIcon from "@lucide/svelte/icons/link";
	import Settings2Icon from "@lucide/svelte/icons/settings-2";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
</script>

<script lang="ts">
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import StarIcon from "@lucide/svelte/icons/star";
	import { untrack } from "svelte";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	const data = $derived([
		[
			{
				label: chinese ? "自定义页面" : "Customize Page",
				icon: Settings2Icon,
			},
			{
				label: chinese ? "转换为知识库" : "Turn into wiki",
				icon: FileTextIcon,
			},
		],
		[
			{
				label: chinese ? "复制链接" : "Copy Link",
				icon: LinkIcon,
			},
			{
				label: chinese ? "创建副本" : "Duplicate",
				icon: CopyIcon,
			},
			{
				label: chinese ? "移动到" : "Move to",
				icon: CornerUpRightIcon,
			},
			{
				label: chinese ? "移到回收站" : "Move to Trash",
				icon: Trash2Icon,
			},
		],
		[
			{
				label: chinese ? "撤销" : "Undo",
				icon: CornerUpLeftIcon,
			},
			{
				label: chinese ? "查看分析" : "View analytics",
				icon: ChartLineIcon,
			},
			{
				label: chinese ? "版本历史" : "Version History",
				icon: GalleryVerticalEndIcon,
			},
			{
				label: chinese ? "显示已删除页面" : "Show delete pages",
				icon: TrashIcon,
			},
			{
				label: chinese ? "通知" : "Notifications",
				icon: BellIcon,
			},
		],
		[
			{
				label: chinese ? "导入" : "Import",
				icon: ArrowUpIcon,
			},
			{
				label: chinese ? "导出" : "Export",
				icon: ArrowDownIcon,
			},
		],
	]);

	let open = $state(false);

	$effect(() => {
		untrack(() => {
			open = true;
		});
	});
</script>

<div class="flex items-center gap-2 text-sm">
	<div class="hidden font-medium text-muted-foreground md:inline-block">
		{chinese ? "10 月 8 日编辑" : "Edit Oct 08"}
	</div>
	<Button aria-label={chinese ? "添加到收藏" : "Add to favorites"} variant="ghost" size="icon-sm">
		<StarIcon />
	</Button>
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="ghost" size="icon-sm" class="data-[state=open]:bg-accent">
					<EllipsisIcon />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-56 overflow-hidden rounded-lg p-0" align="end">
			<Sidebar.Root collapsible="none" class="bg-transparent">
				<Sidebar.Content>
					{#each data as group, index (index)}
						<Sidebar.Group class="border-b last:border-none">
							<Sidebar.GroupContent class="gap-0">
								<Sidebar.Menu>
									{#each group as item, index (index)}
										<Sidebar.MenuItem>
											<Sidebar.MenuButton class="hover:bg-accent hover:text-accent-foreground">
												<item.icon /> <span>{item.label}</span>
											</Sidebar.MenuButton>
										</Sidebar.MenuItem>
									{/each}
								</Sidebar.Menu>
							</Sidebar.GroupContent>
						</Sidebar.Group>
					{/each}
				</Sidebar.Content>
			</Sidebar.Root>
		</Popover.Content>
	</Popover.Root>
</div>
