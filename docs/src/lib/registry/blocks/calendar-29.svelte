<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import { CalendarDate, getLocalTimeZone, today, type DateValue } from "@internationalized/date";
	import { parseDate, zh } from "chrono-node";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	function formatDate(date: DateValue | undefined) {
		if (!date) return "";

		return date.toDate(getLocalTimeZone()).toLocaleDateString(chinese ? "zh-CN" : "en-US", {
			day: "2-digit",
			month: "long",
			year: "numeric",
		});
	}

	const id = $props.id();

	let open = $state(false);
	let value = $state<DateValue | undefined>(today(getLocalTimeZone()).add({ days: 2 }));
	let typedDate = $state<string>();
	let hasEdited = $state(false);
	const inputValue = $derived(
		typedDate ?? (hasEdited ? formatDate(value) : chinese ? "两天后" : "In 2 days")
	);
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-date" class="px-1">{chinese ? "发布日期" : "Schedule Date"}</Label>
	<div class="relative flex gap-2">
		<Input
			id="{id}-date"
			bind:value={
				() => inputValue,
				(v) => {
					hasEdited = true;
					typedDate = v;
					const date = (chinese ? zh.hans.parseDate : parseDate)(v);
					if (date) {
						value = new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
					}
				}
			}
			placeholder={chinese ? "明天或两天后" : "Tomorrow or next week"}
			class="bg-background pe-10"
			onkeydown={(e) => {
				if (e.key === "ArrowDown") {
					e.preventDefault();
					open = true;
				}
			}}
		/>
		<Popover.Root bind:open>
			<Popover.Trigger id="{id}-date-picker">
				{#snippet child({ props })}
					<Button
						size="icon-xs"
						{...props}
						variant="ghost"
						class="absolute end-2 top-1/2 -translate-y-1/2"
					>
						<CalendarIcon class="size-3.5" />
						<span class="sr-only">{chinese ? "选择日期" : "Select date"}</span>
					</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content class="w-auto overflow-hidden p-0" align="end">
				<Calendar
					locale={chinese ? "zh-CN" : "en-US"}
					type="single"
					bind:value
					captionLayout="dropdown"
					onValueChange={() => {
						hasEdited = true;
						typedDate = undefined;
						open = false;
					}}
				/>
			</Popover.Content>
		</Popover.Root>
	</div>
	<div class="px-1 text-sm text-muted-foreground">
		{chinese ? "文章将发布于" : "Your post will be published on"}
		<span class="font-medium">{formatDate(value)}</span>.
	</div>
</div>
