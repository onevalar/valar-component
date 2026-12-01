<script lang="ts">
	import Archive from "@lucide/svelte/icons/archive";
	import ArrowLeft from "@lucide/svelte/icons/arrow-left";
	import CalendarPlus from "@lucide/svelte/icons/calendar-plus";
	import Clock from "@lucide/svelte/icons/clock";
	import ListFilter from "@lucide/svelte/icons/list-filter";
	import MailCheck from "@lucide/svelte/icons/mail-check";
	import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
	import Tag from "@lucide/svelte/icons/tag";
	import Trash2 from "@lucide/svelte/icons/trash-2";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		toolbar = "Message toolbar",
		navigation = "Message navigation",
		back = "Go Back",
		archiveOrReport = "Archive or report message",
		archive = "Archive",
		report = "Report",
		moreActions = "Snooze and more message actions",
		snooze = "Snooze",
		more = "More Options",
		markRead = "Mark as Read",
		addCalendar = "Add to Calendar",
		addList = "Add to List",
		labelAs = "Label As...",
		personal = "Personal",
		work = "Work",
		other = "Other",
		trash = "Trash",
	} = $props();
	let label = $state("personal");
</script>

<ButtonGroup.Root aria-label={toolbar}>
	<ButtonGroup.Root aria-label={navigation} class="hidden sm:flex">
		<Button variant="outline" size="icon" aria-label={back}>
			<ArrowLeft />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={archiveOrReport}>
		<Button variant="outline">{archive}</Button>
		<Button variant="outline">{report}</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={moreActions}>
		<Button variant="outline">{snooze}</Button>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button {...props} variant="outline" size="icon" aria-label={more}>
						<MoreHorizontal />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="w-40">
				<DropdownMenu.Group>
					<DropdownMenu.Item>
						<MailCheck />
						{markRead}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<Archive />
						{archive}
					</DropdownMenu.Item>
				</DropdownMenu.Group>
				<DropdownMenu.Separator />
				<DropdownMenu.Group>
					<DropdownMenu.Item>
						<Clock />
						{snooze}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<CalendarPlus />
						{addCalendar}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<ListFilter />
						{addList}
					</DropdownMenu.Item>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>
							<Tag />
							{labelAs}
						</DropdownMenu.SubTrigger>
						<DropdownMenu.SubContent>
							<DropdownMenu.RadioGroup bind:value={label}>
								<DropdownMenu.RadioItem value="personal">{personal}</DropdownMenu.RadioItem>
								<DropdownMenu.RadioItem value="work">{work}</DropdownMenu.RadioItem>
								<DropdownMenu.RadioItem value="other">{other}</DropdownMenu.RadioItem>
							</DropdownMenu.RadioGroup>
						</DropdownMenu.SubContent>
					</DropdownMenu.Sub>
				</DropdownMenu.Group>
				<DropdownMenu.Separator />
				<DropdownMenu.Group>
					<DropdownMenu.Item variant="destructive">
						<Trash2 />
						{trash}
					</DropdownMenu.Item>
				</DropdownMenu.Group>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</ButtonGroup.Root>
</ButtonGroup.Root>
