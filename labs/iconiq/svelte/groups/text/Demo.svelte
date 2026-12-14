<script lang="ts">
	import { Badge } from "@valar/svelte-ui/badge";
	import { Button } from "@valar/svelte-ui/button";
	import { Kbd } from "@valar/svelte-ui/kbd";
	import { Label } from "@valar/svelte-ui/label";
	import { Marker as ValarMarker, MarkerContent } from "@valar/svelte-ui/marker";
	import { Separator } from "@valar/svelte-ui/separator";
	import { Skeleton } from "@valar/svelte-ui/skeleton";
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
	import DiaText from "./DiaText.svelte";
	import Marker from "./Marker.svelte";
	import MorphText from "./MorphText.svelte";
	import RevealText from "./RevealText.svelte";
	import TextInertia from "./TextInertia.svelte";
	import TextLoop from "./TextLoop.svelte";
	import TextShimmer from "./TextShimmer.svelte";
	import TextTypewriter from "./TextTypewriter.svelte";
	import Typography from "./Typography.svelte";

	const scenario = getCase();

	let refIdx = $state(0);
	let replayKey = $state(0);
	let stepSignal = $state(0);
	let pulseSignal = $state(0);
	let paused = $state(scenario === "paused");
	let split = $state<"word" | "char">(scenario === "char" ? "char" : "word");
	let shimmerDuration = $state(scenario === "fast" ? 1 : 2);
	const shimmerSpread = scenario === "wide" ? 4 : 2;
	let glitch = $state(scenario !== "clean");
	let groupIdx = $state(scenario === "body" ? 2 : 0);
	let typoVariant = $state<TypographyVariant>(
		scenario === "headings" ? "h4" : scenario === "body" ? "paragraph-md" : "h5",
	);
	let markerVariant = $state<MarkerVariant>("wavy");

	const currentTypoGroup = $derived(TYPOGRAPHY_GROUPS[groupIdx]);
	const currentTypoMeta = $derived(TYPOGRAPHY_VARIANT_META[typoVariant]);

	const speedOptions = [
		{ label: "慢速", value: 3.2 },
		{ label: "标准", value: 2 },
		{ label: "快速", value: 1 },
	];

	function nextRefWord() {
		refIdx = (refIdx + 1) % MORPH_WORDS.length;
		log("change", MORPH_WORDS[refIdx]);
	}

	function replay() {
		replayKey += 1;
		log("replay", replayKey);
	}

	function togglePause() {
		paused = !paused;
		log("paused", paused);
	}

	function toggleSplit() {
		split = split === "word" ? "char" : "word";
		log("split", split);
	}

	function setSpeed(val: number) {
		shimmerDuration = val;
		log("duration", val);
	}

	function toggleGlitch() {
		glitch = !glitch;
		log("glitch", glitch);
	}

	function selectTypoGroup(idx: number) {
		groupIdx = idx;
		const first = TYPOGRAPHY_GROUPS[idx].variants[0];
		typoVariant = first;
		log("variant", first);
	}

	function selectTypoVariant(v: TypographyVariant) {
		typoVariant = v;
		log("variant", v);
	}

	function selectMarkerVariant(v: MarkerVariant) {
		markerVariant = v;
		log("variant", v);
	}
</script>

{#if reference}
	{#if demo === "dia-text"}
		<div class="vt-ref-stack">
			<Badge variant="secondary">{scenario === "multi" ? DIA_MULTI_TEXTS[0] : DIA_SINGLE_TEXT}</Badge>
			<p class="vt-muted">Valar 现有 Badge 为静态语义标签，无彩带扫字</p>
		</div>
	{:else if demo === "morph-texts"}
		<div class="vt-ref-stack">
			<Badge variant="outline">{MORPH_WORDS[refIdx]}</Badge>
			<Button variant="outline" size="sm" onclick={nextRefWord}>切换词条</Button>
		</div>
	{:else if demo === "reveal-text"}
		<div class="vt-ref-stack">
			<Label>{REVEAL_SINGLE_LINE}</Label>
			<p class="vt-muted">Valar 现有 Label 直接呈现静态文本</p>
		</div>
	{:else if demo === "shimmer-text"}
		<div class="vt-ref-stack">
			<Skeleton class="h-5 w-48" />
			<p class="vt-muted">Valar 现有 Skeleton 为块级占位，无文字扫光</p>
		</div>
	{:else if demo === "text-inertia"}
		<div class="vt-ref-stack">
			<div class="vt-ref-row">
				{#each INERTIA_TEXT.split(" ") as w (w)}
					<Badge variant="secondary">{w}</Badge>
				{/each}
			</div>
			<p class="vt-muted">Valar 现有 Badge 无指针惯性物理位移</p>
		</div>
	{:else if demo === "text-loop"}
		<div class="vt-ref-stack">
			<Badge variant="default">{LOOP_ITEMS[0]}</Badge>
			<p class="vt-muted">Valar 现有 Badge 为单值状态，无纵向轮播</p>
		</div>
	{:else if demo === "typewriter"}
		<div class="vt-ref-stack">
			<div class="vt-ref-row">
				<Kbd>⌘</Kbd>
				<Kbd>K</Kbd>
				<span>{TYPEWRITER_TEXT}</span>
			</div>
			<p class="vt-muted">Valar 现有 Kbd 用于快捷键提示，无打字机效果</p>
		</div>
	{:else if demo === "typography"}
		<div class="vt-ref-stack">
			<Label>{TYPOGRAPHY_SAMPLE_TEXT}</Label>
			<Separator />
			<p class="vt-muted">Valar 现有 Label 与 Separator，无独立 22 级 Typography 原语</p>
		</div>
	{:else if demo === "marker"}
		<div class="vt-ref-stack">
			<ValarMarker variant="separator">
				<MarkerContent>章节分隔 Marker</MarkerContent>
			</ValarMarker>
			<ValarMarker variant="border">
				<MarkerContent>底边线 Marker</MarkerContent>
			</ValarMarker>
			<p class="vt-muted">Valar 现有 Marker 为分节/时间线分隔，非行内手绘标注</p>
		</div>
	{:else}
		<Badge>{demo}</Badge>
	{/if}
{:else if demo === "dia-text"}
	<div class="vt-stage">
		{#if scenario === "empty"}
			<DiaText text="" />
			<div class="vt-empty">空文本</div>
		{:else}
			<DiaText
				text={scenario === "multi" || scenario === "fixed" ? DIA_MULTI_TEXTS : DIA_SINGLE_TEXT}
				repeat={scenario === "multi" || scenario === "fixed"}
				fixedWidth={scenario === "fixed"}
				duration={1.4}
				repeatDelay={0.9}
				{replayKey}
				onCycle={(idx, val) => log("cycle", `${idx}:${val}`)}
			/>
			<div class="vt-controls">
				<Button variant="outline" size="sm" onclick={replay}>重播</Button>
			</div>
		{/if}
	</div>
{:else if demo === "morph-texts"}
	<div class="vt-stage">
		{#if scenario === "empty"}
			<MorphText words={[]} />
			<div class="vt-empty">空词表</div>
		{:else}
			<MorphText
				words={MORPH_WORDS}
				interval={2600}
				subtext={MORPH_SUBTEXT}
				{paused}
				{stepSignal}
				onChange={(_, word) => log("change", word)}
			/>
			<div class="vt-controls">
				<Button variant="outline" size="sm" onclick={() => (stepSignal += 1)}>下一个</Button>
				<Button variant="outline" size="sm" aria-pressed={paused} onclick={togglePause}>
					{paused ? "继续" : "暂停"}
				</Button>
			</div>
		{/if}
	</div>
{:else if demo === "reveal-text"}
	<div class="vt-stage">
		{#if scenario === "empty"}
			<RevealText text="" />
			<div class="vt-empty">空内容</div>
		{:else}
			<RevealText
				text={scenario === "multiline" ? REVEAL_MULTI_LINES : REVEAL_SINGLE_LINE}
				{split}
				stagger={split === "char" ? 0.03 : 0.09}
				{replayKey}
			/>
			<div class="vt-controls">
				<Button variant="outline" size="sm" onclick={replay}>重播</Button>
				<Button variant="outline" size="sm" aria-pressed={split === "char"} onclick={toggleSplit}>
					{split === "word" ? "切按字" : "切按词"}
				</Button>
			</div>
		{/if}
	</div>
{:else if demo === "shimmer-text"}
	<div class="vt-stage">
		<TextShimmer text={SHIMMER_TEXT} duration={shimmerDuration} spread={shimmerSpread} {paused} />
		<div class="vt-controls">
			{#each speedOptions as item (item.label)}
				<Button
					variant={shimmerDuration === item.value ? "secondary" : "outline"}
					size="sm"
					aria-pressed={shimmerDuration === item.value}
					onclick={() => setSpeed(item.value)}
				>
					{item.label}
				</Button>
			{/each}
			<Button variant="outline" size="sm" aria-pressed={paused} onclick={togglePause}>
				{paused ? "继续" : "暂停"}
			</Button>
		</div>
	</div>
{:else if demo === "text-inertia"}
	<div class="vt-stage">
		{#if scenario === "empty"}
			<TextInertia text="" />
			<div class="vt-empty">空内容</div>
		{:else}
			<TextInertia
				text={INERTIA_TEXT}
				intensity={scenario === "strong" ? 1.6 : 1}
				{pulseSignal}
				onKick={(word) => log("kick", word)}
			/>
			<div class="vt-controls">
				<Button variant="outline" size="sm" onclick={() => (pulseSignal += 1)}>拨动测试</Button>
			</div>
		{/if}
	</div>
{:else if demo === "text-loop"}
	<div class="vt-stage">
		{#if scenario === "empty"}
			<TextLoop items={[]} />
			<div class="vt-empty">空列表</div>
		{:else}
			<div class="vt-loop-sentence">
				<span>Built for</span>
				<TextLoop
					items={LOOP_ITEMS}
					interval={1.5}
					{paused}
					{stepSignal}
					onIndexChange={(idx) => log("index", idx)}
				/>
			</div>
			<div class="vt-controls">
				<Button variant="outline" size="sm" onclick={() => (stepSignal += 1)}>下一项</Button>
				<Button variant="outline" size="sm" aria-pressed={paused} onclick={togglePause}>
					{paused ? "继续" : "暂停"}
				</Button>
			</div>
		{/if}
	</div>
{:else if demo === "typewriter"}
	<div class="vt-stage">
		<TextTypewriter
			text={TYPEWRITER_TEXT}
			duration={scenario === "fast" ? 1.5 : 3}
			{glitch}
			{paused}
			{replayKey}
			onComplete={() => log("complete")}
		/>
		<div class="vt-controls">
			<Button variant="outline" size="sm" onclick={replay}>重打</Button>
			<Button variant="outline" size="sm" aria-pressed={paused} onclick={togglePause}>
				{paused ? "继续" : "暂停"}
			</Button>
			<Button variant="outline" size="sm" aria-pressed={glitch} onclick={toggleGlitch}>纠错</Button>
		</div>
	</div>
{:else if demo === "typography"}
	<div class="vt-stage vt-stage--left">
		{#if scenario === "headings"}
			<div class="vt-typo-list">
				{#each ["h4", "h5", "h6"] as const as v (v)}
					<div class="vt-typo-card">
						<span class="vt-typo-meta">
							{TYPOGRAPHY_VARIANT_META[v].label} · {TYPOGRAPHY_VARIANT_META[v].fontSize}/{TYPOGRAPHY_VARIANT_META[v].lineHeight}
						</span>
						<Typography variant={v}>{TYPOGRAPHY_SAMPLE_TEXT}</Typography>
					</div>
				{/each}
			</div>
		{:else}
			<div class="vt-controls vt-controls--start">
				{#each TYPOGRAPHY_GROUPS as g, idx (g.id)}
					<Button
						variant={idx === groupIdx ? "secondary" : "outline"}
						size="sm"
						aria-pressed={idx === groupIdx}
						onclick={() => selectTypoGroup(idx)}
					>
						{g.label}
					</Button>
				{/each}
			</div>
			<div class="vt-controls vt-controls--start">
				{#each currentTypoGroup.variants as v (v)}
					<Button
						variant={v === typoVariant ? "secondary" : "outline"}
						size="sm"
						aria-pressed={v === typoVariant}
						onclick={() => selectTypoVariant(v)}
					>
						{v}
					</Button>
				{/each}
			</div>
			<div class="vt-typo-card">
				<span class="vt-typo-meta">
					&lt;{currentTypoMeta.element}&gt; · {currentTypoMeta.fontSize}/{currentTypoMeta.lineHeight} · {currentTypoMeta.weight} · {currentTypoMeta.letterSpacing}
				</span>
				<Typography variant={typoVariant}>{TYPOGRAPHY_SAMPLE_TEXT}</Typography>
			</div>
		{/if}
	</div>
{:else if demo === "marker"}
	<div class="vt-stage">
		{#if scenario === "showcase"}
			{#key replayKey}
				<div class="vt-marker-grid">
					{#each MARKER_VARIANT_LIST as v, idx (v)}
						<Marker variant={v} animate={true} delay={idx * 0.05}>
							{MARKER_SPECS[v].label}
						</Marker>
					{/each}
				</div>
			{/key}
			<div class="vt-controls">
				<Button variant="outline" size="sm" onclick={replay}>重绘</Button>
			</div>
		{:else}
			<p class="vt-marker-sample">
				重要细节用
				{#key `${markerVariant}-${replayKey}`}
					<Marker variant={markerVariant} animate={scenario !== "static"}>手绘墨迹</Marker>
				{/key}
				自然标出
			</p>
			<div class="vt-controls">
				{#each MARKER_VARIANT_LIST as v (v)}
					<Button
						variant={markerVariant === v ? "secondary" : "outline"}
						size="sm"
						aria-pressed={markerVariant === v}
						onclick={() => selectMarkerVariant(v)}
					>
						{MARKER_SPECS[v].label}
					</Button>
				{/each}
				<Button variant="outline" size="sm" onclick={replay}>重绘</Button>
			</div>
		{/if}
	</div>
{/if}
