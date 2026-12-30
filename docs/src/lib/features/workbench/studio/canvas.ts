import { z } from "zod";
import { BASE_THEME_NAMES, tokenOverrideSchema } from "../token-overrides.js";
import type { Caption } from "./theme.js";

export const views = {
	sample: ["组件示例", "Examples"],
	overview: ["组件总览", "Components"],
	scenes: ["真实场景", "Scenes"],
	matrix: ["状态矩阵", "States"],
} as const satisfies Record<string, Caption>;
export const scenes = {
	settings: ["设置", "Settings"],
	issues: ["我的问题", "My issues"],
	composer: ["新建问题", "New issue"],
	projects: ["项目", "Projects"],
	agent: ["Agent 对话", "Agent chat"],
	dashboard: ["仪表盘", "Dashboard"],
} as const satisfies Record<string, Caption>;
export type View = keyof typeof views;
export type Scene = keyof typeof scenes;

// Only portable sample data crosses the frame boundary. Never persist form data as tokens.
export const exampleSchema = z
	.object({
		name: z.string().max(120),
		role: z.enum(["editor", "viewer", "owner"]),
		notifications: z.boolean(),
		email: z.boolean(),
		check: z.boolean(),
		mixed: z.union([z.boolean(), z.literal("mixed")]),
		progress: z.number().min(0).max(100),
		tab: z.enum(["all", "mine", "closed"]),
		period: z.enum(["week", "month"]),
		motion: z.boolean(),
		star: z.boolean(),
		count: z.number().int().min(0).max(999),
		radio: z.enum(["public", "private"]),
		value: z.string().max(120),
		submitted: z.boolean(),
	})
	.strict();
export type Example = z.infer<typeof exampleSchema>;
export const initialExample: Example = {
	name: "Valar Studio",
	role: "editor",
	notifications: true,
	email: false,
	check: true,
	mixed: "mixed",
	progress: 68,
	tab: "all",
	period: "week",
	motion: false,
	star: false,
	count: 0,
	radio: "private",
	value: "",
	submitted: false,
};
const scrollMessage = z
	.object({ kind: z.literal("scroll"), fraction: z.number().min(0).max(1) })
	.strict();
export const fromCanvas = z.discriminatedUnion("kind", [
	z.object({ kind: z.literal("ready") }).strict(),
	z.object({ kind: z.literal("change"), patch: exampleSchema.partial() }).strict(),
	scrollMessage,
]);
export const toCanvas = z.discriminatedUnion("kind", [
	z.object({ kind: z.literal("connect") }).strict(),
	z
		.object({
			kind: z.literal("theme"),
			base: z.enum(BASE_THEME_NAMES),
			override: tokenOverrideSchema,
			scheme: z.enum(["light", "dark"]),
		})
		.strict(),
	z.object({ kind: z.literal("sample"), example: exampleSchema }).strict(),
	z
		.object({
			kind: z.literal("view"),
			view: z.enum(["sample", "overview", "scenes", "matrix"]),
			scene: z.enum(["settings", "issues", "composer", "projects", "agent", "dashboard"]),
		})
		.strict(),
	scrollMessage,
]);
export type CanvasMessage = z.infer<typeof toCanvas>;
export type StudioMessage = z.infer<typeof fromCanvas>;
