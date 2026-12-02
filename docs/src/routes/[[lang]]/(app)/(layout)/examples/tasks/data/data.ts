import ArrowDownIcon from "@lucide/svelte/icons/arrow-down";
import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
import CircleIcon from "@lucide/svelte/icons/circle";
import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
import CircleHelpIcon from "@lucide/svelte/icons/circle-help";
import CircleOffIcon from "@lucide/svelte/icons/circle-off";
import TimerIcon from "@lucide/svelte/icons/timer";
import { copy } from "../../copy.js";

export const labels = [
	{
		value: "bug",
		get label() {
			return copy("Bug", "缺陷");
		},
	},
	{
		value: "feature",
		get label() {
			return copy("Feature", "功能");
		},
	},
	{
		value: "documentation",
		get label() {
			return copy("Documentation", "文档");
		},
	},
];

export const statuses = [
	{
		value: "backlog",
		get label() {
			return copy("Backlog", "待安排");
		},
		icon: CircleHelpIcon,
	},
	{
		value: "todo",
		get label() {
			return copy("Todo", "待办");
		},
		icon: CircleIcon,
	},
	{
		value: "in progress",
		get label() {
			return copy("In Progress", "进行中");
		},
		icon: TimerIcon,
	},
	{
		value: "done",
		get label() {
			return copy("Done", "已完成");
		},
		icon: CircleCheckIcon,
	},
	{
		value: "canceled",
		get label() {
			return copy("Canceled", "已取消");
		},
		icon: CircleOffIcon,
	},
];

export const priorities = [
	{
		get label() {
			return copy("Low", "低");
		},
		value: "low",
		icon: ArrowDownIcon,
	},
	{
		get label() {
			return copy("Medium", "中");
		},
		value: "medium",
		icon: ArrowRightIcon,
	},
	{
		get label() {
			return copy("High", "高");
		},
		value: "high",
		icon: ArrowUpIcon,
	},
];
