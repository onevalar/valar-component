<script setup lang="ts">
import { Bubble, BubbleContent } from "@valar/vue-ui/bubble";
import { Button } from "@valar/vue-ui/button";
import {
	Message,
	MessageAvatar,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "@valar/vue-ui/message";
import { Spinner } from "@valar/vue-ui/spinner";
import { Textarea } from "@valar/vue-ui/textarea";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceLine,
	TraceTitle,
} from "@valar/vue-ui/trace";
import { computed, ref } from "vue";
import { demo, log, reference } from "../../../fixture";
import "../../../groups/chat/chat.css";
import {
	AI_INPUT_AGENTS,
	AI_INPUT_DEFAULT_SETTINGS,
	AI_INPUT_MENU_ACTIONS,
	AI_INPUT_MENU_ITEMS,
	AI_INPUT_SETTING_GROUPS,
	getChatCase,
	getInitialMessages,
	getReasoningSteps,
	NEXT_REPLIES,
	NEXT_SENT,
	STREAMING_SAMPLES,
	THINKING_PRESETS,
} from "../../../groups/chat/chat-data";
import AIInput from "./AIInput.vue";
import ChatMessage from "./ChatMessage.vue";
import ReasoningSteps from "./ReasoningSteps.vue";
import StreamingText from "./StreamingText.vue";
import ThinkingIndicator from "./ThinkingIndicator.vue";

const chatCase = getChatCase();
const minimal = chatCase === "minimal";

const refText = ref("");

const messages = ref(getInitialMessages(chatCase));
let replyIdx = 0;
let sentIdx = 0;

function appendMessage(align: "start" | "end") {
	const isStart = align === "start";
	const text = isStart
		? NEXT_REPLIES[replyIdx++ % NEXT_REPLIES.length]
		: NEXT_SENT[sentIdx++ % NEXT_SENT.length];
	const variant = isStart ? (chatCase === "ghost" ? "ghost" : "default") : "primary";
	messages.value = [
		...messages.value,
		{
			id: `m-${Date.now()}-${Math.random()}`,
			align,
			author: isStart ? "Valar" : "You",
			avatar: isStart ? "V" : "Y",
			text,
			time: "10:13",
			variant,
			animated: chatCase !== "static",
		},
	];
	log("append", align, variant);
}

const isCompleted = chatCase === "completed";
const stage = ref(isCompleted ? 2 : 0);
const rsOpen = ref(chatCase === "open" || isCompleted);
const steps = computed(() => getReasoningSteps(stage.value));

const samples =
	chatCase === "fast"
		? STREAMING_SAMPLES.fast
		: chatCase === "multiline"
			? STREAMING_SAMPLES.multiline
			: STREAMING_SAMPLES.default;
const sampleIndex = ref(0);
const runKey = ref(0);

const altPreset = ref(false);
const thinkWords = computed(() =>
	chatCase === "single"
		? THINKING_PRESETS.single
		: altPreset.value
			? THINKING_PRESETS.alt
			: THINKING_PRESETS.default,
);
</script>

<template>
	<div v-if="demo === 'ai-input'" class="vchat-stage">
		<template v-if="reference">
			<Textarea v-model="refText" aria-label="Message" placeholder="Ask for follow-up changes" />
			<div class="vchat-controls">
				<Button
					size="sm"
					:disabled="!refText.trim()"
					@click="() => { log('send', refText.trim()); refText = ''; }"
				>
					发送
				</Button>
			</div>
		</template>
		<AIInput
			v-else
			:agents="minimal ? [] : AI_INPUT_AGENTS"
			:default-agent="AI_INPUT_AGENTS[0].value"
			:setting-groups="minimal ? [] : AI_INPUT_SETTING_GROUPS"
			:default-settings="AI_INPUT_DEFAULT_SETTINGS"
			:menu-actions="minimal ? [] : AI_INPUT_MENU_ACTIONS"
			:menu-items="minimal ? [] : AI_INPUT_MENU_ITEMS"
			:show-messages="chatCase !== 'no-messages'"
			@send="(msg, meta) => log('send', msg, meta)"
			@agent-change="(v) => log('agent', v)"
			@settings-change="(s) => log('settings', s)"
			@menu-select="(v) => log('menu', v)"
			@menu-toggle="(v, checked) => log('toggle', v, checked)"
			@mic-click="() => log('mic')"
			@plus-click="() => log('plus')"
		/>
	</div>

	<div v-else-if="demo === 'message'" class="vchat-stage">
		<MessageGroup v-if="reference">
			<Message v-for="m in messages" :key="m.id" :align="m.align">
				<MessageAvatar>{{ m.avatar }}</MessageAvatar>
				<MessageContent>
					<MessageHeader>{{ m.author }}</MessageHeader>
					<Bubble
						:align="m.align"
						:variant="m.variant === 'primary' ? 'default' : m.variant === 'ghost' ? 'ghost' : 'muted'"
					>
						<BubbleContent>{{ m.text }}</BubbleContent>
					</Bubble>
					<MessageFooter>{{ m.time }}</MessageFooter>
				</MessageContent>
			</Message>
		</MessageGroup>
		<template v-else>
			<ChatMessage :messages="messages" />
			<div class="vchat-controls">
				<Button size="sm" variant="outline" @click="appendMessage('start')">新增回复</Button>
				<Button size="sm" variant="outline" @click="appendMessage('end')">新增发送</Button>
			</div>
		</template>
	</div>

	<div v-else-if="demo === 'reasoning-steps'" class="vchat-stage">
		<Trace v-if="reference">
			<TraceCollapsible :open="rsOpen" @update:open="(v) => { rsOpen = v; log('open', v); }">
				<TraceCollapsibleTrigger>
					<TraceLine :status="stage >= 2 ? undefined : 'running'">
						<TraceTitle>{{ stage >= 2 ? 'Reasoned' : 'Reasoning' }}</TraceTitle>
					</TraceLine>
				</TraceCollapsibleTrigger>
				<TraceCollapsibleContent>
					<TraceLine
						v-for="s in steps.filter((item) => item.status !== 'pending')"
						:key="s.id"
						:status="s.status === 'active' ? 'running' : undefined"
					>
						<TraceTitle>{{ s.label }}</TraceTitle>
						<TraceDescription v-if="s.description">{{ s.description }}</TraceDescription>
					</TraceLine>
				</TraceCollapsibleContent>
			</TraceCollapsible>
		</Trace>
		<template v-else>
			<ReasoningSteps
				:title="stage >= 2 ? 'Reasoned' : 'Reasoning'"
				:steps="steps"
				:open="rsOpen"
				:duration="isCompleted ? 4 : undefined"
				@update:open="(next) => { rsOpen = next; log('open', next); }"
			/>
			<div class="vchat-controls">
				<Button
					size="sm"
					variant="outline"
					@click="() => { stage = (stage + 1) % 3; log('step', stage); }"
				>
					{{ stage >= 2 ? '重置步骤' : '推进步骤' }}
				</Button>
			</div>
		</template>
	</div>

	<div v-else-if="demo === 'streaming-text'" class="vchat-stage">
		<Message v-if="reference" align="start">
			<MessageContent>
				<Bubble variant="muted">
					<BubbleContent>{{ samples[sampleIndex] }}</BubbleContent>
				</Bubble>
			</MessageContent>
		</Message>
		<template v-else>
			<div class="vchat-stream-card">
				<StreamingText
					:key="`${sampleIndex}-${runKey}`"
					:text="samples[sampleIndex]"
					:speed="chatCase === 'fast' ? 40 : 90"
					:settle-delay="chatCase === 'fast' ? 180 : 320"
					:show-cursor="chatCase !== 'fast'"
					@complete="() => log('complete')"
				/>
			</div>
			<div class="vchat-controls">
				<Button size="sm" variant="outline" @click="() => { runKey += 1; log('replay'); }">重播</Button>
				<Button
					size="sm"
					variant="outline"
					@click="() => { sampleIndex = (sampleIndex + 1) % samples.length; log('switch', sampleIndex); }"
				>
					切换文案
				</Button>
			</div>
		</template>
	</div>

	<div v-else class="vchat-stage">
		<div v-if="reference" class="vchat-think-card">
			<div class="vchat-controls">
				<Spinner />
				<span class="vchat-muted">{{ thinkWords[0] }}…</span>
			</div>
		</div>
		<template v-else>
			<div class="vchat-think-card">
				<ThinkingIndicator :words="thinkWords" :interval="2200" :show-icon="chatCase !== 'text-only'" />
			</div>
			<div v-if="chatCase !== 'single'" class="vchat-controls">
				<Button
					size="sm"
					variant="outline"
					@click="() => { altPreset = !altPreset; log('preset', altPreset ? 'alt' : 'default'); }"
				>
					切换状态词
				</Button>
			</div>
		</template>
	</div>
</template>
