import { previewCopy } from "../copy.js";

// English values are the command keys. Only visible labels and search keywords change.
const regions = {
	Americas: {
		"(GMT-5) New York": "(GMT-5) 纽约",
		"(GMT-8) Los Angeles": "(GMT-8) 洛杉矶",
		"(GMT-6) Chicago": "(GMT-6) 芝加哥",
		"(GMT-5) Toronto": "(GMT-5) 多伦多",
		"(GMT-8) Vancouver": "(GMT-8) 温哥华",
		"(GMT-3) São Paulo": "(GMT-3) 圣保罗",
	},
	Europe: {
		"(GMT+0) London": "(GMT+0) 伦敦",
		"(GMT+1) Paris": "(GMT+1) 巴黎",
		"(GMT+1) Berlin": "(GMT+1) 柏林",
		"(GMT+1) Rome": "(GMT+1) 罗马",
		"(GMT+1) Madrid": "(GMT+1) 马德里",
		"(GMT+1) Amsterdam": "(GMT+1) 阿姆斯特丹",
	},
	"Asia/Pacific": {
		"(GMT+9) Tokyo": "(GMT+9) 东京",
		"(GMT+8) Shanghai": "(GMT+8) 上海",
		"(GMT+8) Singapore": "(GMT+8) 新加坡",
		"(GMT+4) Dubai": "(GMT+4) 迪拜",
		"(GMT+11) Sydney": "(GMT+11) 悉尼",
		"(GMT+9) Seoul": "(GMT+9) 首尔",
	},
};

export const timezones = Object.entries(regions).map(([value, items]) => ({
	value,
	items: Object.keys(items),
}));
const labels: Record<string, string> = {
	Americas: "美洲",
	Europe: "欧洲",
	"Asia/Pacific": "亚太地区",
	...regions.Americas,
	...regions.Europe,
	...regions["Asia/Pacific"],
};
export function timezoneLabel(value: string) {
	return previewCopy(value, labels[value] ?? value);
}
