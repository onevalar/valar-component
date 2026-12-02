<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import { CalendarDate, getLocalTimeZone, type DateValue } from "@internationalized/date";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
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

	function isValidDate(date: Date | undefined): date is Date {
		if (!date) return false;
		return !isNaN(date.getTime());
	}

	const id = $props.id();
	let value = $state<DateValue | undefined>(new CalendarDate(2025, 6, 1));
	let open = $state(false);
	let typedDate = $state<string>();
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-date" class="px-1">{chinese ? "订阅日期" : "Subscription Date"}</Label>
	<div class="relative flex gap-2">
		<Input
			id="{id}-date"
			placeholder={chinese ? "2025-06-01" : "June 01, 2025"}
			class="bg-background pe-10"
			bind:value={
				() => typedDate ?? formatDate(value),
				(v) => {
					const date = new Date(
						v
							.trim()
							.replace(/年|月/g, "/")
							.replace(/日$/, "")
							.replace(/^(\d{4})-(\d{1,2})-(\d{1,2})$/, "$1/$2/$3")
					);
					typedDate = v;
					if (isValidDate(date)) {
						value = new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
					}
				}
			}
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
			<Popover.Content
				class="w-auto overflow-hidden p-0"
				align="end"
				alignOffset={-8}
				sideOffset={10}
			>
				<Calendar
					locale={chinese ? "zh-CN" : "en-US"}
					type="single"
					bind:value
					captionLayout="dropdown"
					onValueChange={() => {
						typedDate = undefined;
						open = false;
					}}
				/>
			</Popover.Content>
		</Popover.Root>
	</div>
</div>
