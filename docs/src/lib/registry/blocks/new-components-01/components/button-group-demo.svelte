<script lang="ts">
	import ArchiveIcon from "@lucide/svelte/icons/archive";
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import CalendarPlusIcon from "@lucide/svelte/icons/calendar-plus";
	import ClockIcon from "@lucide/svelte/icons/clock";
	import ListFilterIcon from "@lucide/svelte/icons/list-filter";
	import MailCheckIcon from "@lucide/svelte/icons/mail-check";
	import MoreHorizontalIcon from "@lucide/svelte/icons/more-horizontal";
	import TagIcon from "@lucide/svelte/icons/tag";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	let label = $state("personal");
</script>

<ButtonGroup.Root>
	<ButtonGroup.Root class="hidden sm:flex">
		<Button variant="outline" size="icon" aria-label={chinese ? "返回" : "Go Back"}>
			<ArrowLeftIcon />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button variant="outline">{chinese ? "归档" : "Archive"}</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button variant="outline">{chinese ? "稍后提醒" : "Snooze"}</Button>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button
						variant="outline"
						size="icon"
						aria-label={chinese ? "更多选项" : "More Options"}
						{...props}
					>
						<MoreHorizontalIcon />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="w-52">
				<DropdownMenu.Group>
					<DropdownMenu.Item>
						<MailCheckIcon />
						{chinese ? "标为已读" : "Mark as Read"}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<ArchiveIcon />
						{chinese ? "归档" : "Archive"}
					</DropdownMenu.Item>
				</DropdownMenu.Group>
				<DropdownMenu.Separator />
				<DropdownMenu.Group>
					<DropdownMenu.Item>
						<ClockIcon />
						{chinese ? "稍后提醒" : "Snooze"}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<CalendarPlusIcon />
						{chinese ? "添加到日历" : "Add to Calendar"}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<ListFilterIcon />
						{chinese ? "添加到列表" : "Add to List"}
					</DropdownMenu.Item>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>
							<TagIcon />
							{chinese ? "添加标签…" : "Label As..."}
						</DropdownMenu.SubTrigger>
						<DropdownMenu.SubContent>
							<DropdownMenu.RadioGroup bind:value={label}>
								<DropdownMenu.RadioItem value="personal"
									>{chinese ? "个人" : "Personal"}</DropdownMenu.RadioItem
								>
								<DropdownMenu.RadioItem value="work"
									>{chinese ? "工作" : "Work"}</DropdownMenu.RadioItem
								>
								<DropdownMenu.RadioItem value="other"
									>{chinese ? "其他" : "Other"}</DropdownMenu.RadioItem
								>
							</DropdownMenu.RadioGroup>
						</DropdownMenu.SubContent>
					</DropdownMenu.Sub>
				</DropdownMenu.Group>
				<DropdownMenu.Separator />
				<DropdownMenu.Group>
					<DropdownMenu.Item variant="destructive">
						<Trash2Icon />
						{chinese ? "回收站" : "Trash"}
					</DropdownMenu.Item>
				</DropdownMenu.Group>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</ButtonGroup.Root>
</ButtonGroup.Root>
