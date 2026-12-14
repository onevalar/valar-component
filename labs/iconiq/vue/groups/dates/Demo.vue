<script setup lang="ts">
import { CalendarDate, type DateValue } from "@internationalized/date";
import { Badge } from "@valar/vue-ui/badge";
import { Button } from "@valar/vue-ui/button";
import { Calendar as ValarCalendar } from "@valar/vue-ui/calendar";
import { DatePicker as ValarDatePicker, type Timeframe } from "@valar/vue-ui/date-picker";
import { computed, ref, shallowRef } from "vue";
import { demo, log, reference } from "../../../fixture";
import { getDateKey } from "../../../groups/dates/calendar-core";
import {
	DEMO_MONTH,
	DEMO_RANGE,
	DEMO_TODAY,
	INVALID_TIMEZONE,
	TIMEZONE_PRESETS,
	datesCase,
	formatRangeLog,
	isDemoEventDay,
	isWeekend,
} from "../../../groups/dates/fixtures";
import { formatTimezoneTime, resolveTimezone } from "../../../groups/dates/timezone-core";
import "../../../groups/dates/dates.css";
import Calendar from "./Calendar.vue";
import DatePicker from "./DatePicker.vue";
import Timezone from "./Timezone.vue";
import WeekCalendar from "./WeekCalendar.vue";

const refDate = shallowRef<DateValue | undefined>(
	new CalendarDate(DEMO_TODAY.getFullYear(), DEMO_TODAY.getMonth() + 1, DEMO_TODAY.getDate()),
);
const refTimeframe = ref<Timeframe | undefined>(undefined);
const zone = ref(datesCase === "invalid" ? INVALID_TIMEZONE : TIMEZONE_PRESETS[0].zone);
const live = ref(true);

const refResolved = computed(() => resolveTimezone(zone.value));
const refStaticLabel = computed(() =>
	refResolved.value
		? formatTimezoneTime({
				date: new Date(),
				timeZone: refResolved.value,
				format: datesCase === "24h" ? "24h" : "12h",
				showZoneLabel: true,
				zoneName: datesCase === "offset" ? "offset" : "abbreviation",
				live: false,
			})
		: `Unknown timezone: ${zone.value}`,
);
</script>

<template>
	<div class="dates-lab">
		<template v-if="reference">
			<ValarCalendar
				v-if="demo === 'calendar' || demo === 'week-calendar'"
				v-model="refDate"
				@update:model-value="(v) => log('select', v ? v.toString() : null)"
			/>
			<ValarDatePicker
				v-else-if="demo === 'date-picker'"
				label="Target date"
				v-model="refTimeframe"
				@update:model-value="(v) => log('change', v ?? null)"
			/>
			<template v-else>
				<Badge :variant="refResolved ? 'secondary' : 'destructive'">{{ refStaticLabel }}</Badge>
				<span class="dates-tz-meta">Valar 现有无实时时区时钟，仅以静态 Badge 参照</span>
			</template>
		</template>

		<template v-else-if="demo === 'calendar'">
			<Calendar
				v-if="datesCase === 'range'"
				mode="range"
				size="sm"
				:default-month="DEMO_MONTH"
				:default-range="DEMO_RANGE"
				:modifiers="{ event: isDemoEventDay }"
				:modifier-labels="{ event: 'Event' }"
				@range-select="(r) => log('range', formatRangeLog(r))"
				@month-change="(m) => log('month', getDateKey(m).slice(0, 7))"
			/>
			<Calendar
				v-else
				mode="single"
				size="sm"
				:default-month="DEMO_MONTH"
				:default-selected="DEMO_TODAY"
				:disabled="datesCase === 'disabled' ? isWeekend : undefined"
				:modifiers="{ event: isDemoEventDay }"
				:modifier-labels="{ event: 'Event' }"
				name="event-date"
				@select="(d) => log('select', d ? getDateKey(d) : null)"
				@month-change="(m) => log('month', getDateKey(m).slice(0, 7))"
			/>
		</template>

		<DatePicker
			v-else-if="demo === 'date-picker'"
			:default-value="datesCase === 'clearable' ? DEMO_TODAY : null"
			:clearable="datesCase === 'clearable'"
			:disabled="datesCase === 'disabled'"
			:aria-invalid="datesCase === 'invalid' || undefined"
			name="due-date"
			placeholder="Select a date"
			size="sm"
			@change="(d) => log('change', d ? getDateKey(d) : null)"
			@open-change="(open) => log('open', open)"
		/>

		<WeekCalendar
			v-else-if="demo === 'week-calendar'"
			:default-selected="DEMO_TODAY"
			:default-expanded="datesCase === 'expanded'"
			:week-starts-on="datesCase === 'monday' ? 1 : 0"
			@select="(d) => log('select', getDateKey(d))"
			@expanded-change="(expanded) => log('expanded', expanded)"
		/>

		<div v-else class="dates-tz-card">
			<Timezone
				:zone="zone"
				:format="datesCase === '24h' ? '24h' : '12h'"
				:zone-name="datesCase === 'offset' ? 'offset' : 'abbreviation'"
				:live="live"
				@error="(bad) => log('error', bad)"
			/>
			<div class="dates-tz-controls" role="group" aria-label="选择时区">
				<Button
					v-for="preset in TIMEZONE_PRESETS"
					:key="preset.zone"
					type="button"
					:variant="zone === preset.zone ? 'default' : 'outline'"
					size="xs"
					shape="pill"
					class="dates-tz-chip"
					:aria-pressed="zone === preset.zone"
					@click="
						zone = preset.zone;
						log('zone', preset.zone);
					"
				>
					{{ preset.label }}
				</Button>
				<Button
					type="button"
					:variant="live ? 'default' : 'outline'"
					size="xs"
					shape="pill"
					class="dates-tz-chip"
					:aria-pressed="live"
					@click="
						live = !live;
						log('live', live);
					"
				>
					{{ live ? "秒跳: 开" : "秒跳: 关" }}
				</Button>
			</div>
		</div>
	</div>
</template>
