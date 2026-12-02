<script lang="ts">
	import CalendarPlusIcon from "@lucide/svelte/icons/calendar-plus";
	import { getLocalTimeZone, type DateValue } from "@internationalized/date";
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	let open = $state(false);
	let value = $state<DateValue | undefined>();
	const id = $props.id();

	const triggerLabel = $derived.by(() => {
		if (value)
			return value.toDate(getLocalTimeZone()).toLocaleDateString(chinese ? "zh-CN" : "en-US");
		return chinese ? "选择日期" : "Select date";
	});
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-date" class="px-1">{chinese ? "出生日期" : "Date of birth"}</Label>
	<Drawer.Root bind:open>
		<Drawer.Trigger id="{id}-date">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="w-48 justify-between font-normal">
					{triggerLabel}
					<CalendarPlusIcon />
				</Button>
			{/snippet}
		</Drawer.Trigger>
		<Drawer.Content class="w-auto overflow-hidden p-0">
			<Drawer.Header class="sr-only">
				<Drawer.Title>{chinese ? "选择日期" : "Select date"}</Drawer.Title>
				<Drawer.Description
					>{chinese ? "设置出生日期" : "Set your date of birth"}</Drawer.Description
				>
			</Drawer.Header>
			<Calendar
				locale={chinese ? "zh-CN" : "en-US"}
				type="single"
				bind:value
				captionLayout="dropdown"
				onValueChange={(v) => {
					if (v) {
						open = false;
					}
				}}
				class="mx-auto [--cell-size:clamp(0px,calc(100vw/7.5),52px)]"
			/>
		</Drawer.Content>
	</Drawer.Root>
	<div class="px-1 text-sm text-muted-foreground">
		{chinese ? "此示例在手机上体验最佳。" : "This example works best on mobile."}
	</div>
</div>
