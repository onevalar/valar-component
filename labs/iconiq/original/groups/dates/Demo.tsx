import { useState } from "react";
import { Calendar } from "../../registry/calendar";
import { DatePicker } from "../../registry/date-picker";
import { Timezone } from "../../registry/timezone";
import { WeekCalendar } from "../../registry/week-calendar";
import { demo, log } from "../../../fixture";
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
import "../../../groups/dates/dates.css";

export default function DatesOriginalDemo() {
	const [zone, setZone] = useState(datesCase === "invalid" ? INVALID_TIMEZONE : TIMEZONE_PRESETS[0].zone);
	const [live, setLive] = useState(true);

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
		const isDisabled = datesCase === "disabled";
		const isInvalid = datesCase === "invalid";
		return (
			<div className="dates-lab">
				<DatePicker
					defaultValue={clearable ? DEMO_TODAY : null}
					clearable={clearable}
					disabled={isDisabled}
					aria-invalid={isInvalid || undefined}
					name="due-date"
					placeholder="Select a date"
					calendarProps={{ size: "sm" }}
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

	const format = datesCase === "24h" ? "24h" : "12h";
	const zoneName = datesCase === "offset" ? "offset" : "abbreviation";
	return (
		<div className="dates-lab">
			<div className="dates-tz-card">
				<Timezone
					zone={zone}
					format={format}
					zoneName={zoneName}
					live={live}
					className="dates-tz-clock"
					onError={(bad) => log("error", bad)}
				/>
				<div className="dates-tz-controls" role="group" aria-label="选择时区">
					{TIMEZONE_PRESETS.map((preset) => (
						<button
							key={preset.zone}
							type="button"
							className="dates-tz-chip"
							aria-pressed={zone === preset.zone}
							onClick={() => {
								setZone(preset.zone);
								log("zone", preset.zone);
							}}
						>
							{preset.label}
						</button>
					))}
					<button
						type="button"
						className="dates-tz-chip"
						aria-pressed={live}
						onClick={() => {
							setLive((v) => !v);
							log("live", !live);
						}}
					>
						{live ? "秒跳: 开" : "秒跳: 关"}
					</button>
				</div>
			</div>
		</div>
	);
}
