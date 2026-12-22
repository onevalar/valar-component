const orbSamples = [
	["solving", "Solving….", 64],
	["composing", "Thinking….", 64],
	["listening", "Agent listening…", 20],
	["working", "Working….", 64],
	["searching", "Searching….", 64],
	["connecting", "Solving….", 64],
	["weaving", "Agent planning…", 20],
	["breathing", "Agent thinking…", 20],
	["shaping", "Agent shaping…", 20],
] as const;
const presets = ["pixels-organic", "pixels-mechanic", "sweep-gradient"] as const;
const photos = ["Untitled", "Untitled2", "Untitled4"].map((name) => `/effect-images/${name}.jpg`);

export const effects = {
	"border-beam": [
		"BorderBeam",
		"边框流光",
		"强度",
		["glow", "dither", "pulse", "line", "mono"],
		"点击提示卡片可开关流光。下方同时展示小按钮、搜索框和加载卡片。",
	],
	"thinking-orbs": [
		"ThinkingOrb",
		"思考光球",
		"速度",
		["全部状态", ...orbSamples.map(([state]) => state)],
		"对照九种任务状态，或选择单个状态查看粒子轨迹。",
	],
	"liquid-gooey": [
		"Liquid",
		"液态融合",
		"滑块位置",
		["smooth", "bouncy"],
		"点击加号展开菜单，拖动下方的滑块和文件夹，观察拉伸和回弹。",
	],
	"voice-glow": [
		"VoiceBeam",
		"语音光晕",
		"音量",
		["glow", "dither"],
		"模拟听写时，手机和输入框底部的光带随音量变化。切换样式可交换两种光效，不会打开麦克风。",
	],
	"voice-ring": [
		"VoiceRing",
		"语音光环",
		"音量",
		["ring", "mono"],
		"对照彩色和单色光环的聆听、处理状态。切换样式可调整展示顺序，不会打开麦克风。",
	],
	"metal-fx": [
		"MetalFx",
		"液态金属",
		"强度",
		["chromatic", "silver", "gold"],
		"将指针移近发送箭头，观察金属边缘和相邻按钮的反光。输入框仅作演示，不会发送内容。",
	],
	"img-fx": [
		"ImageGeneration",
		"图片显现",
		"强度",
		["全部样式", ...presets],
		"观察三种加载图案如何显现照片。每张卡片独立随机轮播，图片来自本地。",
	],
	"distortion-waves": [
		"DistortionWave",
		"波浪转场",
		"进度",
		["vertical", "center", "horizontal"],
		"模拟转账，不会产生交易。进度为 0% 时点击 Confirm 播放，点击 Done 返回。拖动进度可查看指定帧。",
	],
} as const;

export type Effect = keyof typeof effects;
export const sourcePages: Record<Effect, string> = {
	"border-beam": "beam",
	"thinking-orbs": "orbs",
	"liquid-gooey": "gooey",
	"voice-glow": "voice",
	"voice-ring": "voice-ring",
	"metal-fx": "metal",
	"img-fx": "image",
	"distortion-waves": "waves",
};
export const names = Object.keys(effects) as Effect[];
export type Settings = {
	name: Effect;
	theme: "light" | "dark";
	variant: number;
	value: number;
	reduced: boolean;
};

export function transferTime() {
	return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function transferRows(sent: boolean, time: string) {
	return [
		["From", "Everyday ·· 4821"],
		sent ? ["Arrived", time] : ["Arrives", "In seconds"],
		["Fee", "Free"],
		["Note", "Studio rent"],
	];
}

export function fixture({ theme, variant, value, reduced }: Settings, toggled: boolean) {
	const level = value / 100;
	const look = effects["border-beam"][3][variant];
	return {
		beam: {
			theme,
			active: !toggled && !reduced,
			strength: level,
			look: look === "dither" ? ("dither" as const) : ("glow" as const),
			colorVariant: look === "mono" ? ("mono" as const) : ("colorful" as const),
			size:
				look === "pulse"
					? ("pulse-inner" as const)
					: look === "line"
						? ("line" as const)
						: ("md" as const),
		},
		orbs: variant ? orbSamples.slice(variant - 1, variant) : orbSamples,
		orb: { theme, speed: level * 2, paused: reduced },
		presets: variant ? presets.slice(variant - 1, variant) : presets,
		image: {
			theme,
			cardBg: theme === "dark" ? "#1B1B1B" : "#fff",
			strength: level,
			images: photos,
			autoReveal: !reduced,
			paused: reduced,
			borderRadius: 20,
		},
		wave: {
			appearance: theme,
			waveStyle: { orientation: 0 },
			type: effects["distortion-waves"][3][variant],
			revealed: toggled,
			scrub: value ? level : null,
			reducedMotion: reduced ? ("always" as const) : ("system" as const),
		},
	};
}
