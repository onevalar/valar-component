import { copy } from "../../copy.js";

export type Preset = {
	id: string;
	name: string;
	label: string;
};

export const presets: Preset[] = [
	{
		id: "9cb0e66a-9937-465d-a188-2c4c4ae2401f",
		name: "Grammatical Standard English",
		get label() {
			return copy(this.name, "标准英语语法");
		},
	},
	{
		id: "61eb0e32-2391-4cd3-adc3-66efe09bc0b7",
		name: "Summarize for a 2nd grader",
		get label() {
			return copy(this.name, "为二年级学生写摘要");
		},
	},
	{
		id: "a4e1fa51-f4ce-4e45-892c-224030a00bdd",
		name: "Text to command",
		get label() {
			return copy(this.name, "文本转命令");
		},
	},
	{
		id: "cc198b13-4933-43aa-977e-dcd95fa30770",
		name: "Q&A",
		get label() {
			return copy(this.name, "问答");
		},
	},
	{
		id: "adfa95be-a575-45fd-a9ef-ea45386c64de",
		name: "English to other languages",
		get label() {
			return copy(this.name, "将英语翻译成其他语言");
		},
	},
	{
		id: "c569a06a-0bd6-43a7-adf9-bf68c09e7a79",
		name: "Parse unstructured data",
		get label() {
			return copy(this.name, "解析非结构化数据");
		},
	},
	{
		id: "15ccc0d7-f37a-4f0a-8163-a37e162877dc",
		name: "Classification",
		get label() {
			return copy(this.name, "分类");
		},
	},
	{
		id: "4641ef41-1c0f-421d-b4b2-70fe431081f3",
		name: "Natural language to Python",
		get label() {
			return copy(this.name, "自然语言转 Python");
		},
	},
	{
		id: "48d34082-72f3-4a1b-a14d-f15aca4f57a0",
		name: "Explain code",
		get label() {
			return copy(this.name, "解释代码");
		},
	},
	{
		id: "dfd42fd5-0394-4810-92c6-cc907d3bfd1a",
		name: "Chat",
		get label() {
			return copy(this.name, "聊天");
		},
	},
];
