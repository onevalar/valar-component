<script setup lang="ts">
import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentGroup,
	AttachmentMedia,
	AttachmentTitle,
} from "@valar/vue-ui/attachment";
import { Bubble, BubbleContent } from "@valar/vue-ui/bubble";
import { Button } from "@valar/vue-ui/button";
import { Card } from "@valar/vue-ui/card";
import {
	CodeBlock,
	CodeBlockContent,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@valar/vue-ui/code-block";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from "@valar/vue-ui/command";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from "@valar/vue-ui/dropdown-menu";
import { InputGroup, InputGroupTextarea } from "@valar/vue-ui/input-group";
import { Marker } from "@valar/vue-ui/marker";
import { Message, MessageContent, MessageFooter } from "@valar/vue-ui/message";
import {
	MessageScrollerButton,
	MessageScrollerContent,
	MessageScrollerItem,
	MessageScrollerProvider,
	MessageScrollerRoot,
	MessageScrollerViewport,
} from "@valar/vue-ui/message-scroller";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/vue-ui/popover";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@valar/vue-ui/trace";
// Adapted from Valar's MIT Svelte registry (cfd989c). See LICENSE.
import {
	computed,
	defineComponent,
	h,
	nextTick,
	onBeforeUnmount,
	reactive,
	ref,
	useId,
	useTemplateRef,
	type PropType,
} from "vue";

const { chinese = false } = defineProps<{ chinese?: boolean }>();
const t = (en: string, zh: string) => (chinese ? zh : en);
const icons = {
	project: "m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10",
	research: "M21 21l-4.3-4.3m2.3-5.7a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
	team: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-3.87a4 4 0 0 1 0 7.75",
	file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6",
	chevron: "m6 9 6 6 6-6",
	plus: "M12 5v14M5 12h14",
	close: "m18 6-12 12M6 6l12 12",
	up: "M12 19V5m-7 7 7-7 7 7",
	down: "M12 5v14m-7-7 7 7 7-7",
	copy: "M8 4V3H3v13h1m4-8h13v13H8z",
} as const;

function Icon({ name }: { name: keyof typeof icons }) {
	return h(
		"svg",
		{
			"aria-hidden": "true",
			class: "size-3.5 shrink-0",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": 2,
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
		},
		[h("path", { d: icons[name] })]
	);
}

const examples = [
	{
		id: "project",
		title: t("Create a new project", "创建新项目"),
		description: t("Turn an idea into a well-scoped project", "把一个想法整理成范围明确的项目"),
		reply: [
			t(
				"Let's start with the outcome. What problem should this project solve, and who will use it?",
				"先从预期结果开始。这个项目想解决什么问题，谁会使用它？"
			),
			t(
				"Share a goal and rough timeline, and I can lay out scope, milestones, and acceptance criteria.",
				"给我一个目标和大致时间，我可以把它整理成范围、里程碑和验收标准。"
			),
		],
	},
	{
		id: "research",
		title: t("Research a topic", "研究一个主题"),
		description: t("Research a topic across the issue backlog", "在待办问题中查找相关信息"),
		reply: [
			t(
				"What feature, problem, or keyword should I look for? You can specify a team or search across the workspace.",
				"你想查找哪个功能、问题或关键词？可以指定一个团队，也可以查看整个工作区。"
			),
			t(
				"I can group the results by theme and flag what needs further verification.",
				"我可以按主题归纳结果，并指出需要进一步验证的地方。"
			),
		],
	},
	{
		id: "team",
		title: t("Set up a new team", "建立新团队"),
		description: t("Create a team that matches how you work", "创建符合协作方式的团队"),
		reply: [
			t(
				"What will this team own? Start with members, responsibilities, and workflow, then set up statuses and projects.",
				"这个团队负责什么？先定下成员、职责和工作流，再配置状态与项目。"
			),
			t(
				"Describe how the team collaborates today and I can outline a proposed setup.",
				"如果你描述目前的协作方式，我可以给出一份可讨论的团队设置草案。"
			),
		],
	},
] as const;
const checklist = [
	t("Confirm that the page title matches the current view.", "确认页面标题与当前场景一致。"),
	t("Make the primary action easy to find.", "让主操作在第一眼就容易找到。"),
	t("Check default, hover, pressed, and disabled states.", "检查普通、悬停、按下和禁用状态。"),
	t("Complete the flow using only a keyboard.", "用键盘完成一次完整流程。"),
	t("Verify where focus goes after changing views.", "确认切换视图后焦点有明确去向。"),
	t("Check how long titles and filenames truncate.", "检查长标题和文件名的截断方式。"),
	t("Verify that the empty state offers a next step.", "验证空状态能引导下一步操作。"),
	t("Make loading states easy to recognize.", "确保加载中的状态可辨认。"),
	t("Check that users can edit or retry after an error.", "检查失败后能否继续编辑或重试。"),
	t("Compare text contrast in both color schemes.", "对照浅色和深色下的文字对比度。"),
	t("Check wrapping and control access on narrow screens.", "在窄屏上检查换行和按钮触达。"),
	t("Verify reading position and jumping to the latest item.", "验证长列表的阅读位置和回到最新。"),
	t("Verify controls with reduced motion enabled.", "确认减少动态效果时控件仍易于理解。"),
	t("Check accessible names for icon-only buttons.", "检查图标按钮都有清晰的可访问名称。"),
	t("Check that assistive technology receives status updates.", "核对状态更新能否被辅助技术感知。"),
	t(
		"Record any interactions or environments that need another pass.",
		"记录仍需复测的交互和环境。"
	),
];
const checklistIntro = t(
	"Here is an interface review checklist. Start with the primary flow, then check the edge states.",
	"这里有一份界面评审清单。可以从主流程开始，再检查边界状态。"
);
const attachmentIntro = t(
	"The attachment is ready. Here is a checklist for reviewing this interface.",
	"已收到附件。下面是一份界面评审清单，可以用来逐项检查这个场景。"
);

type Example = (typeof examples)[number];
type ChatFile = { id: number; file: File; state: "uploading" | "done" | "error"; url?: string };
type Draft = { text: string; files: ChatFile[] };
type Turn = {
	id: string;
	prompt: string;
	example?: Example;
	files: ChatFile[];
	phase: "thinking" | "working" | "streaming" | "done" | "stopped";
	tool: "search" | "file" | null;
	seconds?: number;
	reply: string[];
	items: number;
};
type Chat = { id: string; title: string; date?: string; turns: Turn[] };
const emptyDraft = (): Draft => ({ text: "", files: [] });
const chats = ref<Chat[]>([
	{
		id: "sample",
		title: t("Interface review checklist", "界面评审清单"),
		turns: [
			{
				id: "sample-turn",
				prompt: t("Give me an interface review checklist.", "给我一份界面评审清单。"),
				files: [],
				phase: "done",
				tool: "search",
				seconds: 3,
				reply: [checklistIntro],
				items: checklist.length,
			},
		],
	},
]);
const dateFormat = new Intl.DateTimeFormat(chinese ? "zh-CN" : "en-US", {
	dateStyle: "medium",
	timeStyle: "short",
});
const label = (chat: Chat) => (chat.date ? t("Just now", "刚刚") : t("Sample", "示例"));
const sizeLabel = (size: number) =>
	size < 1024
		? `${size} B`
		: size < 1048576
			? `${Math.round(size / 1024)} KB`
			: `${(size / 1048576).toFixed(1)} MB`;
const tokens = {
	"--agent-panel": "light-dark(#f7f7f8, #131313)",
	"--agent-base": "light-dark(#ededee, #0b0b0b)",
	"--agent-composer": "light-dark(#fff, #181819)",
	"--agent-reply": "light-dark(#fff, #1e1f21)",
	"--agent-file": "light-dark(#f2f2f4, #252628)",
	"--agent-bubble": "light-dark(#ebebee, #222325)",
	"--agent-placeholder": "light-dark(#77777c, #929296)",
	"--agent-send": "light-dark(lch(46% 70 267), lch(48% 72 267))",
	"--foreground": "light-dark(lch(9.794% 0 282), lch(90.826% 1.425 272))",
	"--muted-foreground": "light-dark(lch(39.176% 1.25 282), lch(65% 1.2 272))",
	"--border": "light-dark(#e3e3e7, #29292b)",
	"--popover": "light-dark(white, #222223)",
	"--popover-foreground": "var(--foreground)",
	"--accent": "light-dark(#eaeaec, #262628)",
	"--accent-foreground": "var(--foreground)",
	"--muted": "var(--accent)",
	"--ring": "var(--agent-send)",
};

const Attachments = defineComponent({
	props: {
		files: { type: Array as PropType<ChatFile[]>, required: true },
		removable: Boolean,
	},
	emits: { remove: (_id: number) => true },
	setup(props, { emit }) {
		return () =>
			props.files.length
				? h(
						AttachmentGroup,
						{
							role: "group",
							"aria-label": t("Attachments", "附件"),
							class: "w-full flex-col items-stretch gap-1.5 overflow-x-hidden",
						},
						{
							default: () =>
								props.files.map(({ id, file, state, url }) =>
									h(
										Attachment,
										{
											key: id,
											size: "sm",
											state,
											class:
												"w-full flex-nowrap gap-2 rounded-md border-border bg-(--agent-file) text-foreground",
										},
										{
											default: () => [
												url && file.type.startsWith("image/")
													? h(
															AttachmentMedia,
															{ variant: "image" },
															{ default: () => h("img", { src: url, alt: "" }) }
														)
													: h(
															AttachmentMedia,
															{ class: "text-muted-foreground" },
															{ default: () => h(Icon, { name: "file" }) }
														),
												h(AttachmentContent, null, {
													default: () => [
														h(AttachmentTitle, { title: file.name }, { default: () => file.name }),
														h(AttachmentDescription, null, {
															default: () =>
																state === "uploading"
																	? h(
																			"span",
																			{ role: "status" },
																			t("Preparing attachment…", "正在准备附件…")
																		)
																	: state === "error"
																		? h(
																				"span",
																				{ role: "alert" },
																				t("File exceeds 10 MB", "文件超过 10 MB")
																			)
																		: sizeLabel(file.size),
														}),
													],
												}),
												props.removable
													? h(
															AttachmentActions,
															{ class: "relative! inset-auto!" },
															{
																default: () =>
																	h(
																		AttachmentAction,
																		{
																			"aria-label": t(`Remove ${file.name}`, `移除 ${file.name}`),
																			title: t("Remove attachment", "移除附件"),
																			onClick: () => emit("remove", id),
																		},
																		{ default: () => h(Icon, { name: "close" }) }
																	),
															}
														)
													: url
														? h(
																"a",
																{
																	class:
																		"shrink-0 rounded-md p-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring",
																	href: url,
																	download: file.name,
																	"aria-label": t(`Download ${file.name}`, `下载 ${file.name}`),
																},
																t("Download", "下载")
															)
														: null,
											],
										}
									)
								),
						}
					)
				: null;
	},
});

const drafts = reactive<Record<string, Draft>>({ new: emptyDraft(), sample: emptyDraft() });
const activeId = ref("new");
const showExamples = ref(true);
const historyOpen = ref(false);
const historyLabel = useId();
const section = useTemplateRef<HTMLElement>("section");
const picker = useTemplateRef<HTMLInputElement>("picker");
const copied = reactive<Record<string, string>>({});
let restoreComposer = false;
let serial = 0;
const turnTimers = new Map<string, ReturnType<typeof setTimeout>>();
const fileTimers = new Map<number, ReturnType<typeof setTimeout>>();
const urls = new Set<string>();
const chat = computed(() => chats.value.find(({ id }) => id === activeId.value));
const latest = computed(() => chat.value?.turns.at(-1));
const running = computed(
	() => !!latest.value && latest.value.phase !== "done" && latest.value.phase !== "stopped"
);
const draft = computed(() => drafts[activeId.value]);
const ready = computed(
	() =>
		!!(draft.value.text.trim() || draft.value.files.length) &&
		draft.value.files.every(({ state }) => state === "done")
);
const portalProps = computed(() => ({ to: section.value ?? undefined }));

const focus = () => section.value?.querySelector("textarea")?.focus({ preventScroll: true });

onBeforeUnmount(() => {
	turnTimers.forEach((timer) => clearTimeout(timer));
	fileTimers.forEach((timer) => clearTimeout(timer));
	urls.forEach((url) => URL.revokeObjectURL(url));
});

async function copy(turn: Turn) {
	try {
		await navigator.clipboard.writeText(
			[
				...turn.reply,
				...checklist.slice(0, turn.items).map((item, index) => `${index + 1}. ${item}`),
			].join("\n\n")
		);
		if (section.value) copied[turn.id] = t("Copied", "已复制");
	} catch {
		if (section.value) copied[turn.id] = t("Could not copy", "无法复制");
	}
}

function addFiles(files: File[]) {
	const target = draft.value;
	for (const file of files) {
		const id = ++serial;
		if (file.size > 10 * 1024 * 1024) {
			target.files.push({ id, file, state: "error" });
			continue;
		}
		const url = URL.createObjectURL(file);
		urls.add(url);
		target.files.push({ id, file, state: "uploading", url });
		fileTimers.set(
			id,
			setTimeout(() => {
				fileTimers.delete(id);
				const item = target.files.find((entry) => entry.id === id);
				if (item) item.state = "done";
			}, 350)
		);
	}
}

function removeFile(id: number) {
	const removed = draft.value.files.find((entry) => entry.id === id);
	clearTimeout(fileTimers.get(id));
	fileTimers.delete(id);
	if (removed?.url) {
		URL.revokeObjectURL(removed.url);
		urls.delete(removed.url);
	}
	draft.value.files = draft.value.files.filter((entry) => entry.id !== id);
	focus();
}

function runTurn(turn: Turn) {
	const started = Date.now();
	const paragraphs = turn.example?.reply ?? [turn.files.length ? attachmentIntro : checklistIntro];
	let paragraph = 0,
		offset = 0;
	const schedule = (run: () => void, delay: number) => {
		turnTimers.set(
			turn.id,
			setTimeout(() => {
				turnTimers.delete(turn.id);
				run();
			}, delay)
		);
	};
	function advance() {
		if (paragraph < paragraphs.length) {
			turn.phase = "streaming";
			const text = paragraphs[paragraph];
			offset += chinese ? 7 : 18;
			turn.reply[paragraph] = text.slice(0, offset);
			if (offset >= text.length) {
				paragraph++;
				offset = 0;
			}
			schedule(advance, 80);
		} else if (!turn.example && turn.items < checklist.length) {
			turn.items++;
			schedule(advance, 110);
		} else turn.phase = "done";
	}
	schedule(() => {
		if (!turn.tool) {
			advance();
			return;
		}
		turn.phase = "working";
		schedule(() => {
			turn.seconds = Math.max(1, Math.round((Date.now() - started) / 1000));
			advance();
		}, 780);
	}, 430);
}

async function send(example?: Example) {
	if (running.value || (!example && !ready.value)) return;
	const prompt = example?.title ?? draft.value.text.trim();
	const files = example ? [] : draft.value.files;
	const previous = activeId.value;
	const id = chat.value?.id ?? `chat-${++serial}`;
	const turn = reactive<Turn>({
		id: `turn-${++serial}`,
		prompt,
		files,
		example,
		phase: "thinking",
		tool: example ? null : files.length ? "file" : "search",
		reply: [],
		items: 0,
	});
	if (chat.value) chat.value.turns.push(turn);
	else {
		chats.value.unshift({
			id,
			title: prompt.split("\n")[0].slice(0, 68) || files[0].file.name,
			date: new Date().toISOString(),
			turns: [turn],
		});
		drafts[id] = emptyDraft();
		activeId.value = id;
	}
	if (!example) drafts[previous] = emptyDraft();
	runTurn(turn);
	await nextTick();
	focus();
}

function stop() {
	const turn = latest.value;
	if (!running.value || !turn) return;
	clearTimeout(turnTimers.get(turn.id));
	turnTimers.delete(turn.id);
	turn.phase = "stopped";
	focus();
}

function selectChat(id: string, viaMenu = false) {
	activeId.value = id;
	if (viaMenu) {
		restoreComposer = true;
		historyOpen.value = false;
	} else focus();
}

function openHistory(event: Event) {
	event.preventDefault();
	section.value?.querySelector<HTMLInputElement>('[data-slot="command-input"]')?.focus();
}

function closeHistory(event: Event) {
	if (!restoreComposer) return;
	event.preventDefault();
	restoreComposer = false;
	focus();
}

function chooseFiles(event: Event) {
	const target = event.currentTarget as HTMLInputElement;
	addFiles(Array.from(target.files ?? []));
	target.value = "";
	focus();
}

function keys(event: KeyboardEvent) {
	if (event.isComposing || event.keyCode === 229) return;
	if (event.key === "Enter" && !event.shiftKey) {
		event.preventDefault();
		if (!event.repeat) void send();
	}
	if (event.key.toLowerCase() === "u" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
		event.preventDefault();
		picker.value?.click();
	}
}

function dragOver(event: DragEvent) {
	if (!event.dataTransfer?.types.includes("Files")) return;
	event.preventDefault();
	event.dataTransfer.dropEffect = "copy";
}

function drop(event: DragEvent) {
	if (!event.dataTransfer?.files.length) return;
	event.preventDefault();
	addFiles(Array.from(event.dataTransfer.files));
	focus();
}

const smallButton = "size-6 shrink-0 rounded-full p-0 shadow-none [&_svg]:size-3.5";
</script>

<template>
	<section
		ref="section"
		:aria-label="t('Agent chat', 'Agent 对话')"
		:style="tokens"
		class="@container/agent flex h-[min(79svh,860px)] min-h-[480px] min-w-0 flex-col overflow-hidden rounded-[10px] border border-border bg-(--agent-panel) text-foreground [color-scheme:light] dark:[color-scheme:dark]"
	>
		<header class="flex h-11 shrink-0 items-center border-b border-border px-2.5">
			<h2 class="max-w-full min-w-0" :aria-label="chat?.title ?? t('New chat', '新对话')">
				<Popover v-model:open="historyOpen">
					<PopoverTrigger
						:aria-label="t('Switch chat', '切换对话')"
						:title="t('Switch chat', '切换对话')"
						class="flex h-7 max-w-full items-center gap-1.5 rounded-full px-2 text-[13px] font-medium hover:bg-accent focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring aria-expanded:bg-accent"
					>
						<span class="truncate">{{ chat?.title ?? t("New chat", "新对话") }}</span
						><span class="text-muted-foreground"><Icon name="chevron" /></span>
					</PopoverTrigger>
					<PopoverContent
						as-child
						appearance="surface"
						align="start"
						:portal-props="portalProps"
						class="w-[264px] max-w-[calc(100vw-2rem)] gap-0 p-0"
						@open-auto-focus="openHistory"
						@close-auto-focus="closeHistory"
					>
						<div :aria-labelledby="historyLabel">
							<span :id="historyLabel" class="sr-only">{{ t("Chat history", "对话历史") }}</span>
							<Command class="rounded-xl bg-transparent">
								<CommandInput
									:aria-label="t('Search chats', '搜索对话')"
									:placeholder="t('Search chats…', '搜索对话…')"
								/>
								<CommandList :aria-label="t('Chat results', '对话搜索结果')">
									<CommandEmpty>{{ t("No matching chats", "没有匹配的对话") }}</CommandEmpty>
									<CommandGroup
										><CommandItem
											value="new"
											:keywords="[t('New chat', '新对话')]"
											@select="selectChat('new', true)"
											><Icon name="plus" />{{ t("New chat", "新对话") }}</CommandItem
										></CommandGroup
									>
									<CommandSeparator />
									<CommandGroup :heading="t('Recent chats', '最近对话')">
										<CommandItem
											v-for="item in chats"
											:key="item.id"
											:value="item.id"
											:keywords="[item.title]"
											class="justify-between"
											@select="selectChat(item.id, true)"
											><span class="min-w-0 truncate">{{ item.title }}</span
											><span class="shrink-0 text-xs text-muted-foreground">{{
												label(item)
											}}</span></CommandItem
										>
									</CommandGroup>
								</CommandList>
							</Command>
						</div>
					</PopoverContent>
				</Popover>
			</h2>
		</header>
		<div
			:class="
				chat
					? 'flex min-h-0 flex-1 flex-col'
					: 'min-h-0 flex-1 overflow-y-auto bg-linear-to-b from-(--agent-panel) to-(--agent-base)'
			"
		>
			<div
				:class="
					chat
						? 'contents'
						: 'mx-auto flex min-h-full w-full max-w-[744px] flex-col justify-center gap-3 px-3 py-6 sm:px-4'
				"
			>
				<MessageScrollerProvider v-if="chat" :key="chat.id" default-scroll-position="start">
					<MessageScrollerRoot class="min-h-0 flex-1">
						<MessageScrollerViewport :aria-label="t('Conversation messages', '对话消息')">
							<MessageScrollerContent
								:aria-busy="running"
								class="mx-auto w-full max-w-[824px] gap-6 px-3 pt-4 pb-8 sm:px-4"
							>
								<MessageScrollerItem v-if="chat.date" :message-id="`${chat.id}-time`"
									><time
										:datetime="chat.date"
										class="block text-center text-xs text-muted-foreground"
										>{{ dateFormat.format(new Date(chat.date)) }}</time
									></MessageScrollerItem
								>
								<template v-for="turn in chat.turns" :key="turn.id">
									<MessageScrollerItem :message-id="`${turn.id}-user`" scroll-anchor>
										<Message align="end" role="group" :aria-label="t('Your message', '你的消息')">
											<MessageContent class="items-end">
												<Bubble variant="muted" align="end" class="max-w-[92%] sm:max-w-[77%]">
													<BubbleContent
														class="space-y-2 rounded-lg border-0 bg-(--agent-bubble) px-3 py-2 text-[15px] leading-6"
													>
														<Attachments :files="turn.files" />
														<span
															v-if="turn.example"
															class="inline-flex items-center gap-1 rounded border border-border px-1"
															><Icon :name="turn.example.id" />{{ turn.prompt }}</span
														>
														<p v-else-if="turn.prompt" class="wrap-anywhere whitespace-pre-wrap">
															{{ turn.prompt }}
														</p>
													</BubbleContent>
												</Bubble>
											</MessageContent>
										</Message>
									</MessageScrollerItem>
									<MessageScrollerItem :message-id="`${turn.id}-reply`">
										<Message role="group" :aria-label="t('Agent reply', 'Agent 回复')">
											<MessageContent class="gap-2">
												<Marker
													v-if="turn.phase === 'thinking'"
													class="text-[13px] text-muted-foreground motion-safe:animate-pulse"
													>{{ t("Thinking…", "思考中…") }}</Marker
												>
												<Trace
													v-if="
														turn.tool &&
														turn.phase !== 'thinking' &&
														(turn.phase !== 'stopped' || turn.seconds)
													"
												>
													<TraceCollapsible>
														<TraceCollapsibleTrigger class="rounded-sm py-0.5 text-[13px]">{{
															turn.seconds
																? t(
																		`Worked for ${turn.seconds} ${turn.seconds === 1 ? "second" : "seconds"}`,
																		`用时 ${turn.seconds} 秒`
																	)
																: t("Working…", "处理中…")
														}}</TraceCollapsibleTrigger>
														<TraceCollapsibleContent
															class="space-y-2 ps-2 pt-1 motion-reduce:animate-none"
														>
															<TraceLine :status="turn.seconds ? undefined : 'running'">
																<TraceIcon
																	><Icon :name="turn.tool === 'file' ? 'file' : 'research'"
																/></TraceIcon>
																<TraceTitle>{{
																	turn.tool === "file"
																		? turn.seconds
																			? t("Checked attachments", "已检查附件")
																			: t("Checking attachments…", "正在检查附件…")
																		: turn.seconds
																			? t("Searched sample issues", "已搜索示例问题")
																			: t("Searching sample issues…", "正在搜索示例问题…")
																}}</TraceTitle>
																<TraceDescription v-if="turn.seconds && turn.tool === 'search'">{{
																	t("Review checklist", "评审清单")
																}}</TraceDescription>
															</TraceLine>
															<CodeBlock v-if="turn.seconds && turn.tool === 'file'">
																<CodeBlockHeader
																	><CodeBlockTitle>{{
																		t("Local attachment metadata", "本地附件信息")
																	}}</CodeBlockTitle></CodeBlockHeader
																>
																<CodeBlockContent
																	class="focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
																	:aria-label="t('Attachment metadata', '附件元数据')"
																	wrap
																	:code="
																		turn.files
																			.map(({ file }) => `${file.name} · ${sizeLabel(file.size)}`)
																			.join('\n')
																	"
																/>
															</CodeBlock>
														</TraceCollapsibleContent>
													</TraceCollapsible>
												</Trace>
												<Bubble v-if="turn.reply.length" variant="ghost" class="w-full">
													<BubbleContent class="w-full border-0 text-[15px] leading-6">
														<p
															v-for="(paragraph, index) in turn.reply"
															:key="index"
															class="mb-3 last:mb-0"
														>
															{{ paragraph }}
														</p>
														<ol v-if="turn.items" class="list-decimal space-y-1 ps-6">
															<li v-for="item in checklist.slice(0, turn.items)" :key="item">
																{{ item }}
															</li>
														</ol>
													</BubbleContent>
												</Bubble>
												<p
													v-if="turn.phase === 'stopped'"
													role="status"
													class="text-xs text-muted-foreground"
												>
													{{ t("Response stopped", "已停止回复") }}
												</p>
												<MessageFooter
													v-if="
														turn.phase === 'done' || (turn.phase === 'stopped' && turn.reply.length)
													"
													class="gap-1"
												>
													<Button
														variant="ghost"
														size="icon-xs"
														:aria-label="t('Copy reply', '复制回复')"
														:title="t('Copy reply', '复制回复')"
														@click="copy(turn)"
														><Icon name="copy"
													/></Button>
													<span role="status" class="text-xs text-muted-foreground">{{
														copied[turn.id]
													}}</span>
												</MessageFooter>
											</MessageContent>
										</Message>
									</MessageScrollerItem>
								</template>
							</MessageScrollerContent>
						</MessageScrollerViewport>
						<MessageScrollerButton
							:aria-label="t('Scroll to latest', '跳到最新消息')"
							size="xs"
							class="h-7 w-auto gap-1 rounded-full border bg-(--agent-bubble) px-2.5 text-xs shadow-sm data-[direction=end]:bottom-2"
							><Icon name="down" />{{ t("Latest", "最新") }}</MessageScrollerButton
						>
					</MessageScrollerRoot>
				</MessageScrollerProvider>
				<form
					:aria-label="t('Chat composer', '对话输入')"
					:class="chat ? 'mx-auto w-full max-w-[848px] shrink-0 px-3 pb-3 sm:px-4' : 'w-full'"
					@submit.prevent="send()"
					@dragover="dragOver"
					@drop="drop"
				>
					<span class="sr-only" role="status">{{
						running ? t("Agent is responding", "Agent 正在回复") : ""
					}}</span>
					<InputGroup
						appearance="composer"
						class="flex h-auto flex-col items-stretch gap-2 rounded-xl border border-border px-3 pt-4 pb-2.5 shadow-none sm:px-4"
						:class="chat ? 'bg-(--agent-reply)' : 'bg-(--agent-composer)'"
					>
						<div class="flex max-h-[min(35svh,17rem)] min-w-0 flex-col gap-2 overflow-y-auto">
							<Attachments :files="draft.files" removable @remove="removeFile" />
							<InputGroupTextarea
								v-model="draft.text"
								:aria-label="t('Message Agent', '发送消息给 Agent')"
								:placeholder="chat ? t('Reply…', '回复…') : t('Ask Agent…', '问问 Agent…')"
								:rows="1"
								class="field-sizing-content max-h-36 w-full flex-none rounded-none border-0 bg-transparent p-0 text-[15px] leading-6 shadow-none outline-none placeholder:text-(--agent-placeholder) focus-visible:ring-0 md:text-[15px]"
								:class="chat ? 'min-h-[68px]' : 'min-h-11'"
								@keydown="keys"
								@paste="addFiles(Array.from($event.clipboardData?.files ?? []))"
							/>
						</div>
						<div class="flex items-center justify-end gap-2">
							<input ref="picker" type="file" hidden multiple @change="chooseFiles" />
							<DropdownMenu>
								<DropdownMenuTrigger as-child
									><Button
										variant="ghost"
										size="icon-xs"
										:aria-label="t('Add files', '添加附件')"
										:title="t('Add files', '添加附件')"
										:class="[smallButton, 'text-muted-foreground']"
										><Icon name="plus" /></Button
								></DropdownMenuTrigger>
								<DropdownMenuContent
									appearance="surface"
									align="end"
									class="w-48"
									:portal-props="portalProps"
								>
									<DropdownMenuItem
										aria-keyshortcuts="Meta+Shift+U Control+Shift+U"
										:aria-label="t('File', '文件')"
										@select="picker?.click()"
										><Icon name="file" />{{ t("File", "文件")
										}}<DropdownMenuShortcut aria-hidden="true" class="tracking-normal"
											>Ctrl/⌘ Shift U</DropdownMenuShortcut
										></DropdownMenuItem
									>
								</DropdownMenuContent>
							</DropdownMenu>
							<Button
								v-if="running"
								type="button"
								size="icon-xs"
								:class="[smallButton, 'bg-(--agent-send) text-white hover:bg-(--agent-send)/85']"
								:aria-label="t('Stop responding', '停止回复')"
								:title="t('Stop responding', '停止回复')"
								@click="stop"
								><span aria-hidden="true" class="size-2 rounded-[2px] bg-current"
							/></Button>
							<Button
								v-else
								type="submit"
								size="icon-xs"
								:disabled="!ready"
								:class="[
									smallButton,
									'bg-(--agent-send) text-white hover:bg-(--agent-send)/85',
									chat
										? 'disabled:bg-accent disabled:text-muted-foreground disabled:opacity-100'
										: 'disabled:opacity-80',
								]"
								:aria-label="t('Send message', '发送消息')"
								:title="t('Send message', '发送消息')"
								><Icon name="up"
							/></Button>
						</div>
					</InputGroup>
				</form>
				<template v-if="!chat">
					<template v-if="showExamples">
						<div class="mt-2 flex items-center justify-between px-2">
							<p class="text-xs text-muted-foreground">
								{{ t("Get started with some examples", "从这些示例开始") }}
							</p>
							<Button
								variant="ghost"
								size="icon-xs"
								:aria-label="t('Dismiss examples', '隐藏示例')"
								@click="
									showExamples = false;
									focus();
								"
								><Icon name="close"
							/></Button>
						</div>
						<div class="grid gap-2 @min-[525px]/agent:grid-cols-3">
							<Card
								v-for="example in examples"
								:key="example.id"
								size="sm"
								class="min-w-0 rounded-lg border border-border bg-transparent p-0 shadow-none ring-0 hover:bg-accent"
							>
								<button
									type="button"
									class="flex min-h-19 w-full items-center gap-3 rounded-lg p-3 text-start focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring @min-[525px]/agent:min-h-[132px] @min-[525px]/agent:flex-col @min-[525px]/agent:items-start @min-[525px]/agent:justify-between @min-[525px]/agent:p-4"
									@click="send(example)"
								>
									<span class="grid size-5 shrink-0 place-items-center text-muted-foreground"
										><Icon :name="example.id"
									/></span>
									<span class="space-y-1"
										><span class="block text-[13px] leading-4 font-medium">{{ example.title }}</span
										><span class="block text-xs leading-[18px] text-muted-foreground">{{
											example.description
										}}</span></span
									>
								</button>
							</Card>
						</div>
					</template>
					<nav :aria-label="t('Recent chats', '最近对话')" class="flex flex-col">
						<Button
							v-for="item in chats.slice(0, 4)"
							:key="item.id"
							variant="ghost"
							size="sm"
							class="h-8 w-full justify-between rounded-md px-3 text-[13px] font-normal text-muted-foreground"
							@click="selectChat(item.id)"
							><span class="min-w-0 truncate">{{ item.title }}</span
							><span class="shrink-0 text-xs">{{ label(item) }}</span></Button
						>
					</nav>
				</template>
			</div>
		</div>
	</section>
</template>
