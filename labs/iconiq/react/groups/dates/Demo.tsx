import { useState } from "react";
import { Badge } from "@valar/react-ui/badge";
import { Button } from "@valar/react-ui/button";
import { Calendar as ValarCalendar } from "@valar/react-ui/calendar";
import { DatePicker as ValarDatePicker, type Timeframe } from "@valar/react-ui/date-picker";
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
import { Calendar } from "./Calendar";
import { DatePicker } from "./DatePicker";
import { Timezone } from "./Timezone";
import { WeekCalendar } from "./WeekCalendar";

export default function DatesReactDemo() {
	const [refDate, setRefDate] = useState<Date | undefined>(DEMO_TODAY);
	const [refTimeframe, setRefTimeframe] = useState<Timeframe | undefined>(undefined);
	const [zone, setZone] = useState(
		datesCase === "invalid" ? INVALID_TIMEZONE : TIMEZONE_PRESETS[0].zone,
	);
	const [live, setLive] = useState(true);

	if (reference) {
		if (demo === "calendar" || demo === "week-calendar") {
			return (
				<div className="dates-lab">
					<ValarCalendar
						mode="single"
						selected={refDate}
						onSelect={(d) => {
							setRefDate(d);
							log("select", d ? getDateKey(d) : null);
						}}
					/>
				</div>
			);
		}
		if (demo === "date-picker") {
			return (
				<div className="dates-lab">
					<ValarDatePicker
						label="Target date"
						value={refTimeframe}
						onValueChange={(v) => {
							setRefTimeframe(v);
							log("change", v ?? null);
						}}
					/>
				</div>
			);
		}
		const resolved = resolveTimezone(zone);
		const staticLabel = resolved
			? formatTimezoneTime({
					date: new Date(),
					timeZone: resolved,
					format: datesCase === "24h" ? "24h" : "12h",
					showZoneLabel: true,
					zoneName: datesCase === "offset" ? "offset" : "abbreviation",
					live: false,
				})
			: `Unknown timezone: ${zone}`;
		return (
			<div className="dates-lab">
				<Badge variant={resolved ? "secondary" : "destructive"}>{staticLabel}</Badge>
				<span className="dates-tz-meta">Valar 现有无实时时区时钟，仅以静态 Badge 参照</span>
			</div>
		);
	}

	if (demo === "calendar") {
		if (datesCase === "range") {
			return (
				<div className="dates-lab">
					<Calendar
						mode="range"
						size="sm"
						defaultMonth={DEMO_MONTH}
						defaultRange={DEMO_RANGE}
						modifiers={{ event: isDemoEventDay }}
						modifierLabels={{ event: "Event" }}
						onRangeSelect={(range) => log("range", formatRangeLog(range))}
						onMonthChange={(m) => log("month", getDateKey(m).slice(0, 7))}
					/>
				</div>
			);
		}
		return (
			<div className="dates-lab">
				<Calendar
					mode="single"
					size="sm"
					defaultMonth={DEMO_MONTH}
					defaultSelected={DEMO_TODAY}
					disabled={datesCase === "disabled" ? isWeekend : undefined}
					modifiers={{ event: isDemoEventDay }}
					modifierLabels={{ event: "Event" }}
					name="event-date"
					onSelect={(d) => log("select", d ? getDateKey(d) : null)}
					onMonthChange={(m) => log("month", getDateKey(m).slice(0, 7))}
				/>
			</div>
		);
	}

	if (demo === "date-picker") {
		const clearable = datesCase === "clearable";
		return (
			<div className="dates-lab">
				<DatePicker
					defaultValue={clearable ? DEMO_TODAY : null}
					clearable={clearable}
					disabled={datesCase === "disabled"}
					aria-invalid={datesCase === "invalid" || undefined}
					name="due-date"
					placeholder="Select a date"
					size="sm"
					onChange={(d) => log("change", d ? getDateKey(d) : null)}
					onOpenChange={(open) => log("open", open)}
				/>
			</div>
		);
	}

	if (demo === "week-calendar") {
		return (
			<div className="dates-lab">
				<WeekCalendar
					defaultSelected={DEMO_TODAY}
					defaultExpanded={datesCase === "expanded"}
					weekStartsOn={datesCase === "monday" ? 1 : 0}
					onSelect={(d) => log("select", getDateKey(d))}
					onExpandedChange={(expanded) => log("expanded", expanded)}
				/>
			</div>
		);
	}

	return (
		<div className="dates-lab">
			<div className="dates-tz-card">
				<Timezone
					zone={zone}
					format={datesCase === "24h" ? "24h" : "12h"}
					zoneName={datesCase === "offset" ? "offset" : "abbreviation"}
					live={live}
					onError={(bad) => log("error", bad)}
				/>
				<div className="dates-tz-controls" role="group" aria-label="选择时区">
					{TIMEZONE_PRESETS.map((preset) => (
						<Button
							key={preset.zone}
							type="button"
							variant={zone === preset.zone ? "default" : "outline"}
							size="xs"
							shape="pill"
							className="dates-tz-chip"
							aria-pressed={zone === preset.zone}
							onClick={() => {
								setZone(preset.zone);
								log("zone", preset.zone);
							}}
						>
							{preset.label}
						</Button>
					))}
					<Button
						type="button"
						variant={live ? "default" : "outline"}
						size="xs"
						shape="pill"
						className="dates-tz-chip"
						aria-pressed={live}
						onClick={() => {
							setLive((v) => !v);
							log("live", !live);
						}}
					>
						{live ? "秒跳: 开" : "秒跳: 关"}
					</Button>
				</div>
			</div>
		</div>
	);
}
