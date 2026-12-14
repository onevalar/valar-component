<script setup lang="ts">
import { Badge } from "@valar/vue-ui/badge";
import { Button } from "@valar/vue-ui/button";
import { Kbd } from "@valar/vue-ui/kbd";
import { Label } from "@valar/vue-ui/label";
import { Marker as ValarMarker, MarkerContent } from "@valar/vue-ui/marker";
import { Separator } from "@valar/vue-ui/separator";
import { Skeleton } from "@valar/vue-ui/skeleton";
import { computed, ref } from "vue";
import { demo, log, reference } from "../../../fixture";
import {
	DIA_MULTI_TEXTS,
	DIA_SINGLE_TEXT,
	getCase,
	INERTIA_TEXT,
	LOOP_ITEMS,
	MARKER_SPECS,
	MARKER_VARIANT_LIST,
	MORPH_SUBTEXT,
	MORPH_WORDS,
	REVEAL_MULTI_LINES,
	REVEAL_SINGLE_LINE,
	SHIMMER_TEXT,
	TYPEWRITER_TEXT,
	TYPOGRAPHY_GROUPS,
	TYPOGRAPHY_SAMPLE_TEXT,
	TYPOGRAPHY_VARIANT_META,
	type MarkerVariant,
	type TypographyVariant,
} from "../../../groups/text/logic";
import "../../../groups/text/styles.css";
import DiaText from "./DiaText.vue";
import Marker from "./Marker.vue";
import MorphText from "./MorphText.vue";
import RevealText from "./RevealText.vue";
import TextInertia from "./TextInertia.vue";
import TextLoop from "./TextLoop.vue";
import TextShimmer from "./TextShimmer.vue";
import TextTypewriter from "./TextTypewriter.vue";
import Typography from "./Typography.vue";

const scenario = getCase();

// Shared interactive state
const refIdx = ref(0);
const replayKey = ref(0);
const stepSignal = ref(0);
const pulseSignal = ref(0);
const paused = ref(scenario === "paused");
const split = ref<"word" | "char">(scenario === "char" ? "char" : "word");
const shimmerDuration = ref(scenario === "fast" ? 1 : 2);
const shimmerSpread = scenario === "wide" ? 4 : 2;
const glitch = ref(scenario !== "clean");
const groupIdx = ref(scenario === "body" ? 2 : 0);
const typoVariant = ref<TypographyVariant>(
	scenario === "headings" ? "h4" : scenario === "body" ? "paragraph-md" : "h5",
);
const markerVariant = ref<MarkerVariant>("wavy");

const currentTypoGroup = computed(() => TYPOGRAPHY_GROUPS[groupIdx.value]);
const currentTypoMeta = computed(() => TYPOGRAPHY_VARIANT_META[typoVariant.value]);

const speedOptions = [
	{ label: "慢速", value: 3.2 },
	{ label: "标准", value: 2 },
	{ label: "快速", value: 1 },
];

function nextRefWord() {
	refIdx.value = (refIdx.value + 1) % MORPH_WORDS.length;
	log("change", MORPH_WORDS[refIdx.value]);
}

function replay() {
	replayKey.value += 1;
	log("replay", replayKey.value);
}

function togglePause() {
	paused.value = !paused.value;
	log("paused", paused.value);
}

function toggleSplit() {
	split.value = split.value === "word" ? "char" : "word";
	log("split", split.value);
}

function setSpeed(val: number) {
	shimmerDuration.value = val;
	log("duration", val);
}

function toggleGlitch() {
	glitch.value = !glitch.value;
	log("glitch", glitch.value);
}

function selectTypoGroup(idx: number) {
	groupIdx.value = idx;
	const first = TYPOGRAPHY_GROUPS[idx].variants[0];
	typoVariant.value = first;
	log("variant", first);
}

function selectTypoVariant(v: TypographyVariant) {
	typoVariant.value = v;
	log("variant", v);
}

function selectMarkerVariant(v: MarkerVariant) {
	markerVariant.value = v;
	log("variant", v);
}
</script>

<template>
	<!-- Reference Pane -->
	<template v-if="reference">
		<div v-if="demo === 'dia-text'" class="vt-ref-stack">
			<Badge variant="secondary">{{ scenario === "multi" ? DIA_MULTI_TEXTS[0] : DIA_SINGLE_TEXT }}</Badge>
			<p class="vt-muted">Valar 现有 Badge 为静态语义标签，无彩带扫字</p>
		</div>
		<div v-else-if="demo === 'morph-texts'" class="vt-ref-stack">
			<Badge variant="outline">{{ MORPH_WORDS[refIdx] }}</Badge>
			<Button variant="outline" size="sm" @click="nextRefWord">切换词条</Button>
		</div>
		<div v-else-if="demo === 'reveal-text'" class="vt-ref-stack">
			<Label>{{ REVEAL_SINGLE_LINE }}</Label>
			<p class="vt-muted">Valar 现有 Label 直接呈现静态文本</p>
		</div>
		<div v-else-if="demo === 'shimmer-text'" class="vt-ref-stack">
			<Skeleton class="h-5 w-48" />
			<p class="vt-muted">Valar 现有 Skeleton 为块级占位，无文字扫光</p>
		</div>
		<div v-else-if="demo === 'text-inertia'" class="vt-ref-stack">
			<div class="vt-ref-row">
				<Badge v-for="w in INERTIA_TEXT.split(' ')" :key="w" variant="secondary">{{ w }}</Badge>
			</div>
			<p class="vt-muted">Valar 现有 Badge 无指针惯性物理位移</p>
		</div>
		<div v-else-if="demo === 'text-loop'" class="vt-ref-stack">
			<Badge variant="default">{{ LOOP_ITEMS[0] }}</Badge>
			<p class="vt-muted">Valar 现有 Badge 为单值状态，无纵向轮播</p>
		</div>
		<div v-else-if="demo === 'typewriter'" class="vt-ref-stack">
			<div class="vt-ref-row">
				<Kbd>⌘</Kbd>
				<Kbd>K</Kbd>
				<span>{{ TYPEWRITER_TEXT }}</span>
			</div>
			<p class="vt-muted">Valar 现有 Kbd 用于快捷键提示，无打字机效果</p>
		</div>
		<div v-else-if="demo === 'typography'" class="vt-ref-stack">
			<Label>{{ TYPOGRAPHY_SAMPLE_TEXT }}</Label>
			<Separator />
			<p class="vt-muted">Valar 现有 Label 与 Separator，无独立 22 级 Typography 原语</p>
		</div>
		<div v-else-if="demo === 'marker'" class="vt-ref-stack">
			<ValarMarker variant="separator">
				<MarkerContent>章节分隔 Marker</MarkerContent>
			</ValarMarker>
			<ValarMarker variant="border">
				<MarkerContent>底边线 Marker</MarkerContent>
			</ValarMarker>
			<p class="vt-muted">Valar 现有 Marker 为分节/时间线分隔，非行内手绘标注</p>
		</div>
		<Badge v-else>{{ demo }}</Badge>
	</template>

	<!-- Adapted Native Vue Components -->
	<template v-else>
		<div v-if="demo === 'dia-text'" class="vt-stage">
			<template v-if="scenario === 'empty'">
				<DiaText text="" />
				<div class="vt-empty">空文本</div>
			</template>
			<template v-else>
				<DiaText
					:text="scenario === 'multi' || scenario === 'fixed' ? DIA_MULTI_TEXTS : DIA_SINGLE_TEXT"
					:repeat="scenario === 'multi' || scenario === 'fixed'"
					:fixed-width="scenario === 'fixed'"
					:duration="1.4"
					:repeat-delay="0.9"
					:replay-key="replayKey"
					@cycle="(idx, val) => log('cycle', `${idx}:${val}`)"
				/>
				<div class="vt-controls">
					<Button variant="outline" size="sm" @click="replay">重播</Button>
				</div>
			</template>
		</div>

		<div v-else-if="demo === 'morph-texts'" class="vt-stage">
			<template v-if="scenario === 'empty'">
				<MorphText :words="[]" />
				<div class="vt-empty">空词表</div>
			</template>
			<template v-else>
				<MorphText
					:words="MORPH_WORDS"
					:interval="2600"
					:subtext="MORPH_SUBTEXT"
					:paused="paused"
					:step-signal="stepSignal"
					@change="(_, word) => log('change', word)"
				/>
				<div class="vt-controls">
					<Button variant="outline" size="sm" @click="stepSignal += 1">下一个</Button>
					<Button variant="outline" size="sm" :aria-pressed="paused" @click="togglePause">
						{{ paused ? "继续" : "暂停" }}
					</Button>
				</div>
			</template>
		</div>

		<div v-else-if="demo === 'reveal-text'" class="vt-stage">
			<template v-if="scenario === 'empty'">
				<RevealText text="" />
				<div class="vt-empty">空内容</div>
			</template>
			<template v-else>
				<RevealText
					:text="scenario === 'multiline' ? REVEAL_MULTI_LINES : REVEAL_SINGLE_LINE"
					:split="split"
					:stagger="split === 'char' ? 0.03 : 0.09"
					:replay-key="replayKey"
				/>
				<div class="vt-controls">
					<Button variant="outline" size="sm" @click="replay">重播</Button>
					<Button variant="outline" size="sm" :aria-pressed="split === 'char'" @click="toggleSplit">
						{{ split === "word" ? "切按字" : "切按词" }}
					</Button>
				</div>
			</template>
		</div>

		<div v-else-if="demo === 'shimmer-text'" class="vt-stage">
			<TextShimmer :text="SHIMMER_TEXT" :duration="shimmerDuration" :spread="shimmerSpread" :paused="paused" />
			<div class="vt-controls">
				<Button
					v-for="item in speedOptions"
					:key="item.label"
					:variant="shimmerDuration === item.value ? 'secondary' : 'outline'"
					size="sm"
					:aria-pressed="shimmerDuration === item.value"
					@click="setSpeed(item.value)"
				>
					{{ item.label }}
				</Button>
				<Button variant="outline" size="sm" :aria-pressed="paused" @click="togglePause">
					{{ paused ? "继续" : "暂停" }}
				</Button>
			</div>
		</div>

		<div v-else-if="demo === 'text-inertia'" class="vt-stage">
			<template v-if="scenario === 'empty'">
				<TextInertia text="" />
				<div class="vt-empty">空内容</div>
			</template>
			<template v-else>
				<TextInertia
					:text="INERTIA_TEXT"
					:intensity="scenario === 'strong' ? 1.6 : 1"
					:pulse-signal="pulseSignal"
					@kick="(word) => log('kick', word)"
				/>
				<div class="vt-controls">
					<Button variant="outline" size="sm" @click="pulseSignal += 1">拨动测试</Button>
				</div>
			</template>
		</div>

		<div v-else-if="demo === 'text-loop'" class="vt-stage">
			<template v-if="scenario === 'empty'">
				<TextLoop :items="[]" />
				<div class="vt-empty">空列表</div>
			</template>
			<template v-else>
				<div class="vt-loop-sentence">
					<span>Built for</span>
					<TextLoop
						:items="LOOP_ITEMS"
						:interval="1.5"
						:paused="paused"
						:step-signal="stepSignal"
						@index-change="(idx) => log('index', idx)"
					/>
				</div>
				<div class="vt-controls">
					<Button variant="outline" size="sm" @click="stepSignal += 1">下一项</Button>
					<Button variant="outline" size="sm" :aria-pressed="paused" @click="togglePause">
						{{ paused ? "继续" : "暂停" }}
					</Button>
				</div>
			</template>
		</div>

		<div v-else-if="demo === 'typewriter'" class="vt-stage">
			<TextTypewriter
				:text="TYPEWRITER_TEXT"
				:duration="scenario === 'fast' ? 1.5 : 3"
				:glitch="glitch"
				:paused="paused"
				:replay-key="replayKey"
				@complete="() => log('complete')"
			/>
			<div class="vt-controls">
				<Button variant="outline" size="sm" @click="replay">重打</Button>
				<Button variant="outline" size="sm" :aria-pressed="paused" @click="togglePause">
					{{ paused ? "继续" : "暂停" }}
				</Button>
				<Button variant="outline" size="sm" :aria-pressed="glitch" @click="toggleGlitch">纠错</Button>
			</div>
		</div>

		<div v-else-if="demo === 'typography'" class="vt-stage vt-stage--left">
			<div v-if="scenario === 'headings'" class="vt-typo-list">
				<div v-for="v in (['h4', 'h5', 'h6'] as const)" :key="v" class="vt-typo-card">
					<span class="vt-typo-meta">
						{{ TYPOGRAPHY_VARIANT_META[v].label }} · {{ TYPOGRAPHY_VARIANT_META[v].fontSize }}/{{
							TYPOGRAPHY_VARIANT_META[v].lineHeight
						}}
					</span>
					<Typography :variant="v">{{ TYPOGRAPHY_SAMPLE_TEXT }}</Typography>
				</div>
			</div>
			<template v-else>
				<div class="vt-controls vt-controls--start">
					<Button
						v-for="(g, idx) in TYPOGRAPHY_GROUPS"
						:key="g.id"
						:variant="idx === groupIdx ? 'secondary' : 'outline'"
						size="sm"
						:aria-pressed="idx === groupIdx"
						@click="selectTypoGroup(idx)"
					>
						{{ g.label }}
					</Button>
				</div>
				<div class="vt-controls vt-controls--start">
					<Button
						v-for="v in currentTypoGroup.variants"
						:key="v"
						:variant="v === typoVariant ? 'secondary' : 'outline'"
						size="sm"
						:aria-pressed="v === typoVariant"
						@click="selectTypoVariant(v)"
					>
						{{ v }}
					</Button>
				</div>
				<div class="vt-typo-card">
					<span class="vt-typo-meta">
						&lt;{{ currentTypoMeta.element }}&gt; · {{ currentTypoMeta.fontSize }}/{{
							currentTypoMeta.lineHeight
						}} · {{ currentTypoMeta.weight }} · {{ currentTypoMeta.letterSpacing }}
					</span>
					<Typography :variant="typoVariant">{{ TYPOGRAPHY_SAMPLE_TEXT }}</Typography>
				</div>
			</template>
		</div>

		<div v-else-if="demo === 'marker'" class="vt-stage">
			<template v-if="scenario === 'showcase'">
				<div :key="replayKey" class="vt-marker-grid">
					<Marker
						v-for="(v, idx) in MARKER_VARIANT_LIST"
						:key="v"
						:variant="v"
						:animate="true"
						:delay="idx * 0.05"
					>
						{{ MARKER_SPECS[v].label }}
					</Marker>
				</div>
				<div class="vt-controls">
					<Button variant="outline" size="sm" @click="replay">重绘</Button>
				</div>
			</template>
			<template v-else>
				<p class="vt-marker-sample">
					重要细节用
					<Marker :key="`${markerVariant}-${replayKey}`" :variant="markerVariant" :animate="scenario !== 'static'">
						手绘墨迹
					</Marker>
					自然标出
				</p>
				<div class="vt-controls">
					<Button
						v-for="v in MARKER_VARIANT_LIST"
						:key="v"
						:variant="markerVariant === v ? 'secondary' : 'outline'"
						size="sm"
						:aria-pressed="markerVariant === v"
						@click="selectMarkerVariant(v)"
					>
						{{ MARKER_SPECS[v].label }}
					</Button>
					<Button variant="outline" size="sm" @click="replay">重绘</Button>
				</div>
			</template>
		</div>
	</template>
</template>
