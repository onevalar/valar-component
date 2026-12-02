import { copy } from "../../copy.js";

export const types = ["GPT-3", "Codex"];

export type ModelType = (typeof types)[number];

export type Model<Type = string> = {
	id: string;
	name: string;
	description: string;
	strengths?: string;
	type: Type;
};

export const models: Model<ModelType>[] = [
	{
		id: "c305f976-8e38-42b1-9fb7-d21b2e34f0da",
		name: "text-davinci-003",
		get description() {
			return copy(
				"Most capable GPT-3 model. Can do any task the other models can do, often with higher quality, longer output and better instruction-following. Also supports inserting completions within text.",
				"能力最强的 GPT-3 模型，通常能生成质量更高、更长且更符合指令的内容，也支持在文本中间插入补全。"
			);
		},
		type: "GPT-3",
		get strengths() {
			return copy(
				"Complex intent, cause and effect, creative generation, search, summarization for audience",
				"复杂意图理解、因果推理、创意生成、搜索、面向特定读者的摘要"
			);
		},
	},
	{
		id: "464a47c3-7ab5-44d7-b669-f9cb5a9e8465",
		name: "text-curie-001",
		get description() {
			return copy(
				"Very capable, but faster and lower cost than Davinci.",
				"能力出色，比 Davinci 更快，成本更低。"
			);
		},
		type: "GPT-3",
		get strengths() {
			return copy(
				"Language translation, complex classification, sentiment, summarization",
				"语言翻译、复杂分类、情感分析、摘要"
			);
		},
	},
	{
		id: "ac0797b0-7e31-43b6-a494-da7e2ab43445",
		name: "text-babbage-001",
		get description() {
			return copy(
				"Capable of straightforward tasks, very fast, and lower cost.",
				"适合直接明了的任务，速度快且成本较低。"
			);
		},
		type: "GPT-3",
		get strengths() {
			return copy("Moderate classification, semantic search", "中等难度的分类、语义搜索");
		},
	},
	{
		id: "be638fb1-973b-4471-a49c-290325085802",
		name: "text-ada-001",
		get description() {
			return copy(
				"Capable of very simple tasks, usually the fastest model in the GPT-3 series, and lowest cost.",
				"适合简单任务，通常是 GPT-3 系列中速度最快、成本最低的模型。"
			);
		},
		type: "GPT-3",
		get strengths() {
			return copy(
				"Parsing text, simple classification, address correction, keywords",
				"文本解析、简单分类、地址纠错、关键词提取"
			);
		},
	},
	{
		id: "b43c0ea9-5ad4-456a-ae29-26cd77b6d0fb",
		name: "code-davinci-002",
		get description() {
			return copy(
				"Most capable Codex model. Particularly good at translating natural language to code. In addition to completing code, also supports inserting completions within code.",
				"能力最强的 Codex 模型，尤其擅长将自然语言转换为代码。除续写代码外，也支持在代码中间插入补全。"
			);
		},
		type: "Codex",
	},
	{
		id: "bbd57291-4622-4a21-9eed-dd6bd786fdd1",
		name: "code-cushman-001",
		get description() {
			return copy(
				"Almost as capable as Davinci Codex, but slightly faster. This speed advantage may make it preferable for real-time applications.",
				"能力接近 Davinci Codex，速度略快，适合实时应用。"
			);
		},
		type: "Codex",
		get strengths() {
			return copy("Real-time application where low-latency is preferable", "对延迟敏感的实时应用");
		},
	},
];
