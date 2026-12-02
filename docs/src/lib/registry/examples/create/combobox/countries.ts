import { previewCopy } from "../copy.js";

const regions = {
	"North America": "北美洲",
	Europe: "欧洲",
	Oceania: "大洋洲",
	Asia: "亚洲",
	"South America": "南美洲",
};

function country(
	code: string,
	value: string,
	valueLabel: string,
	chinese: string,
	region: keyof typeof regions
) {
	return {
		code,
		value,
		valueLabel,
		get label() {
			return previewCopy(valueLabel, chinese);
		},
		get continent() {
			return previewCopy(region, regions[region]);
		},
	};
}

export const countries = [
	country("us", "united-states", "United States", "美国", "North America"),
	country("gb", "united-kingdom", "United Kingdom", "英国", "Europe"),
	country("ca", "canada", "Canada", "加拿大", "North America"),
	country("au", "australia", "Australia", "澳大利亚", "Oceania"),
	country("de", "germany", "Germany", "德国", "Europe"),
	country("fr", "france", "France", "法国", "Europe"),
	country("jp", "japan", "Japan", "日本", "Asia"),
	country("cn", "china", "China", "中国", "Asia"),
	country("br", "brazil", "Brazil", "巴西", "South America"),
	country("in", "india", "India", "印度", "Asia"),
];
