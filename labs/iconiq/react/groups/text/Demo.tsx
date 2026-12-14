import { Badge } from "@valar/react-ui/badge";
import { Button } from "@valar/react-ui/button";
import { Kbd } from "@valar/react-ui/kbd";
import { Label } from "@valar/react-ui/label";
import { Marker as ValarMarker, MarkerContent } from "@valar/react-ui/marker";
import { Separator } from "@valar/react-ui/separator";
import { Skeleton } from "@valar/react-ui/skeleton";
import { useState } from "react";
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
import {
	DiaText,
	Marker,
	MorphText,
	RevealText,
	TextInertia,
	TextLoop,
	TextShimmer,
	TextTypewriter,
	Typography,
} from "./components";

function ReferenceView({ slug, scenario }: { slug: string; scenario: string }) {
	const [idx, setIdx] = useState(0);
	switch (slug) {
		case "dia-text":
			return (
				<div className="vt-ref-stack">
					<Badge variant="secondary">{scenario === "multi" ? DIA_MULTI_TEXTS[0] : DIA_SINGLE_TEXT}</Badge>
					<p className="vt-muted">Valar 现有 Badge 为静态语义标签，无彩带扫字</p>
				</div>
			);
		case "morph-texts":
			return (
				<div className="vt-ref-stack">
					<Badge variant="outline">{MORPH_WORDS[idx]}</Badge>
					<Button
						variant="outline"
						size="sm"
						onClick={() => {
							const next = (idx + 1) % MORPH_WORDS.length;
							setIdx(next);
							log("change", MORPH_WORDS[next]);
						}}
					>
						切换词条
					</Button>
				</div>
			);
		case "reveal-text":
			return (
				<div className="vt-ref-stack">
					<Label>{REVEAL_SINGLE_LINE}</Label>
					<p className="vt-muted">Valar 现有 Label 直接呈现静态文本</p>
				</div>
			);
		case "shimmer-text":
			return (
				<div className="vt-ref-stack">
					<Skeleton className="h-5 w-48" />
					<p className="vt-muted">Valar 现有 Skeleton 为块级占位，无文字扫光</p>
				</div>
			);
		case "text-inertia":
			return (
				<div className="vt-ref-stack">
					<div className="vt-ref-row">
						{INERTIA_TEXT.split(" ").map((w) => (
							<Badge key={w} variant="secondary">
								{w}
							</Badge>
						))}
					</div>
					<p className="vt-muted">Valar 现有 Badge 无指针惯性物理位移</p>
				</div>
			);
		case "text-loop":
			return (
				<div className="vt-ref-stack">
					<Badge variant="default">{LOOP_ITEMS[0]}</Badge>
					<p className="vt-muted">Valar 现有 Badge 为单值状态，无纵向轮播</p>
				</div>
			);
		case "typewriter":
			return (
				<div className="vt-ref-stack">
					<div className="vt-ref-row">
						<Kbd>⌘</Kbd>
						<Kbd>K</Kbd>
						<span>{TYPEWRITER_TEXT}</span>
					</div>
					<p className="vt-muted">Valar 现有 Kbd 用于快捷键提示，无打字机效果</p>
				</div>
			);
		case "typography":
			return (
				<div className="vt-ref-stack">
					<Label>{TYPOGRAPHY_SAMPLE_TEXT}</Label>
					<Separator />
					<p className="vt-muted">Valar 现有 Label 与 Separator，无独立 22 级 Typography 原语</p>
				</div>
			);
		case "marker":
			return (
				<div className="vt-ref-stack">
					<ValarMarker variant="separator">
						<MarkerContent>章节分隔 Marker</MarkerContent>
					</ValarMarker>
					<ValarMarker variant="border">
						<MarkerContent>底边线 Marker</MarkerContent>
					</ValarMarker>
					<p className="vt-muted">Valar 现有 Marker 为分节/时间线分隔，非行内手绘标注</p>
				</div>
			);
		default:
			return <Badge>{slug}</Badge>;
	}
}

function DiaDemo({ scenario }: { scenario: string }) {
	const [replayKey, setReplayKey] = useState(0);
	const isMulti = scenario === "multi" || scenario === "fixed";
	if (scenario === "empty") {
		return (
			<div className="vt-stage">
				<DiaText text="" />
				<div className="vt-empty">空文本</div>
			</div>
		);
	}
	return (
		<div className="vt-stage">
			<DiaText
				text={isMulti ? DIA_MULTI_TEXTS : DIA_SINGLE_TEXT}
				repeat={isMulti}
				fixedWidth={scenario === "fixed"}
				duration={1.4}
				repeatDelay={0.9}
				replayKey={replayKey}
				onCycle={(idx, val) => log("cycle", `${idx}:${val}`)}
			/>
			<div className="vt-controls">
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						setReplayKey((k) => k + 1);
						log("replay", replayKey + 1);
					}}
				>
					重播
				</Button>
			</div>
		</div>
	);
}

function MorphDemo({ scenario }: { scenario: string }) {
	const [paused, setPaused] = useState(scenario === "paused");
	const [stepSignal, setStepSignal] = useState(0);
	if (scenario === "empty") {
		return (
			<div className="vt-stage">
				<MorphText words={[]} />
				<div className="vt-empty">空词表</div>
			</div>
		);
	}
	return (
		<div className="vt-stage">
			<MorphText
				words={MORPH_WORDS}
				interval={2600}
				subtext={MORPH_SUBTEXT}
				paused={paused}
				stepSignal={stepSignal}
				onChange={(_, word) => log("change", word)}
			/>
			<div className="vt-controls">
				<Button variant="outline" size="sm" onClick={() => setStepSignal((s) => s + 1)}>
					下一个
				</Button>
				<Button
					variant="outline"
					size="sm"
					aria-pressed={paused}
					onClick={() => {
						setPaused((p) => !p);
						log("paused", !paused);
					}}
				>
					{paused ? "继续" : "暂停"}
				</Button>
			</div>
		</div>
	);
}

function RevealDemo({ scenario }: { scenario: string }) {
	const [replayKey, setReplayKey] = useState(0);
	const [split, setSplit] = useState<"word" | "char">(scenario === "char" ? "char" : "word");
	if (scenario === "empty") {
		return (
			<div className="vt-stage">
				<RevealText text="" />
				<div className="vt-empty">空内容</div>
			</div>
		);
	}
	return (
		<div className="vt-stage">
			<RevealText
				text={scenario === "multiline" ? REVEAL_MULTI_LINES : REVEAL_SINGLE_LINE}
				split={split}
				stagger={split === "char" ? 0.03 : 0.09}
				replayKey={replayKey}
			/>
			<div className="vt-controls">
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						setReplayKey((k) => k + 1);
						log("replay", replayKey + 1);
					}}
				>
					重播
				</Button>
				<Button
					variant="outline"
					size="sm"
					aria-pressed={split === "char"}
					onClick={() => {
						const next = split === "word" ? "char" : "word";
						setSplit(next);
						log("split", next);
					}}
				>
					{split === "word" ? "切按字" : "切按词"}
				</Button>
			</div>
		</div>
	);
}

function ShimmerDemo({ scenario }: { scenario: string }) {
	const [duration, setDuration] = useState(scenario === "fast" ? 1 : 2);
	const [paused, setPaused] = useState(false);
	const spread = scenario === "wide" ? 4 : 2;
	return (
		<div className="vt-stage">
			<TextShimmer duration={duration} spread={spread} paused={paused}>
				{SHIMMER_TEXT}
			</TextShimmer>
			<div className="vt-controls">
				{[
					{ label: "慢速", value: 3.2 },
					{ label: "标准", value: 2 },
					{ label: "快速", value: 1 },
				].map((item) => (
					<Button
						key={item.label}
						variant={duration === item.value ? "secondary" : "outline"}
						size="sm"
						aria-pressed={duration === item.value}
						onClick={() => {
							setDuration(item.value);
							log("duration", item.value);
						}}
					>
						{item.label}
					</Button>
				))}
				<Button
					variant="outline"
					size="sm"
					aria-pressed={paused}
					onClick={() => {
						setPaused((p) => !p);
						log("paused", !paused);
					}}
				>
					{paused ? "继续" : "暂停"}
				</Button>
			</div>
		</div>
	);
}

function InertiaDemo({ scenario }: { scenario: string }) {
	const [pulse, setPulse] = useState(0);
	const intensity = scenario === "strong" ? 1.6 : 1;
	if (scenario === "empty") {
		return (
			<div className="vt-stage">
				<TextInertia text="" />
				<div className="vt-empty">空内容</div>
			</div>
		);
	}
	return (
		<div className="vt-stage">
			<TextInertia
				text={INERTIA_TEXT}
				intensity={intensity}
				pulseSignal={pulse}
				onKick={(word) => log("kick", word)}
			/>
			<div className="vt-controls">
				<Button variant="outline" size="sm" onClick={() => setPulse((p) => p + 1)}>
					拨动测试
				</Button>
			</div>
		</div>
	);
}

function LoopDemo({ scenario }: { scenario: string }) {
	const [paused, setPaused] = useState(scenario === "paused");
	const [step, setStep] = useState(0);
	if (scenario === "empty") {
		return (
			<div className="vt-stage">
				<TextLoop items={[]} />
				<div className="vt-empty">空列表</div>
			</div>
		);
	}
	return (
		<div className="vt-stage">
			<div className="vt-loop-sentence">
				<span>Built for</span>
				<TextLoop
					items={LOOP_ITEMS}
					interval={1.5}
					paused={paused}
					stepSignal={step}
					onIndexChange={(idx) => log("index", idx)}
				/>
			</div>
			<div className="vt-controls">
				<Button variant="outline" size="sm" onClick={() => setStep((s) => s + 1)}>
					下一项
				</Button>
				<Button
					variant="outline"
					size="sm"
					aria-pressed={paused}
					onClick={() => {
						setPaused((p) => !p);
						log("paused", !paused);
					}}
				>
					{paused ? "继续" : "暂停"}
				</Button>
			</div>
		</div>
	);
}

function TypewriterDemo({ scenario }: { scenario: string }) {
	const [replayKey, setReplayKey] = useState(0);
	const [paused, setPaused] = useState(false);
	const [glitch, setGlitch] = useState(scenario !== "clean");
	const duration = scenario === "fast" ? 1.5 : 3;
	return (
		<div className="vt-stage">
			<TextTypewriter
				text={TYPEWRITER_TEXT}
				duration={duration}
				glitch={glitch}
				paused={paused}
				replayKey={replayKey}
				onComplete={() => log("complete")}
			/>
			<div className="vt-controls">
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						setReplayKey((k) => k + 1);
						log("replay", replayKey + 1);
					}}
				>
					重打
				</Button>
				<Button
					variant="outline"
					size="sm"
					aria-pressed={paused}
					onClick={() => {
						setPaused((p) => !p);
						log("paused", !paused);
					}}
				>
					{paused ? "继续" : "暂停"}
				</Button>
				<Button
					variant="outline"
					size="sm"
					aria-pressed={glitch}
					onClick={() => {
						setGlitch((g) => !g);
						log("glitch", !glitch);
					}}
				>
					纠错
				</Button>
			</div>
		</div>
	);
}

function TypographyDemo({ scenario }: { scenario: string }) {
	const [groupIdx, setGroupIdx] = useState(scenario === "body" ? 2 : 0);
	const [variant, setVariant] = useState<TypographyVariant>(
		scenario === "headings" ? "h4" : scenario === "body" ? "paragraph-md" : "h5",
	);
	const group = TYPOGRAPHY_GROUPS[groupIdx];
	const meta = TYPOGRAPHY_VARIANT_META[variant];

	if (scenario === "headings") {
		return (
			<div className="vt-stage vt-stage--left">
				<div className="vt-typo-list">
					{(["h4", "h5", "h6"] as const).map((v) => (
						<div key={v} className="vt-typo-card">
							<span className="vt-typo-meta">
								{TYPOGRAPHY_VARIANT_META[v].label} · {TYPOGRAPHY_VARIANT_META[v].fontSize}/
								{TYPOGRAPHY_VARIANT_META[v].lineHeight}
							</span>
							<Typography variant={v}>{TYPOGRAPHY_SAMPLE_TEXT}</Typography>
						</div>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="vt-stage vt-stage--left">
			<div className="vt-controls vt-controls--start">
				{TYPOGRAPHY_GROUPS.map((g, idx) => (
					<Button
						key={g.id}
						variant={idx === groupIdx ? "secondary" : "outline"}
						size="sm"
						aria-pressed={idx === groupIdx}
						onClick={() => {
							setGroupIdx(idx);
							const first = g.variants[0];
							setVariant(first);
							log("variant", first);
						}}
					>
						{g.label}
					</Button>
				))}
			</div>
			<div className="vt-controls vt-controls--start">
				{group.variants.map((v) => (
					<Button
						key={v}
						variant={v === variant ? "secondary" : "outline"}
						size="sm"
						aria-pressed={v === variant}
						onClick={() => {
							setVariant(v);
							log("variant", v);
						}}
					>
						{v}
					</Button>
				))}
			</div>
			<div className="vt-typo-card">
				<span className="vt-typo-meta">
					&lt;{meta.element}&gt; · {meta.fontSize}/{meta.lineHeight} · {meta.weight} · {meta.letterSpacing}
				</span>
				<Typography variant={variant}>{TYPOGRAPHY_SAMPLE_TEXT}</Typography>
			</div>
		</div>
	);
}

function MarkerDemo({ scenario }: { scenario: string }) {
	const [variant, setVariant] = useState<MarkerVariant>("wavy");
	const [runKey, setRunKey] = useState(0);
	const animate = scenario !== "static";

	if (scenario === "showcase") {
		return (
			<div className="vt-stage">
				<div className="vt-marker-grid" key={runKey}>
					{MARKER_VARIANT_LIST.map((v, idx) => (
						<Marker key={v} variant={v} animate={animate} delay={idx * 0.05}>
							{MARKER_SPECS[v].label}
						</Marker>
					))}
				</div>
				<div className="vt-controls">
					<Button
						variant="outline"
						size="sm"
						onClick={() => {
							setRunKey((k) => k + 1);
							log("replay", runKey + 1);
						}}
					>
						重绘
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className="vt-stage">
			<p className="vt-marker-sample">
				重要细节用{" "}
				<Marker key={`${variant}-${runKey}`} variant={variant} animate={animate}>
					手绘墨迹
				</Marker>{" "}
				自然标出
			</p>
			<div className="vt-controls">
				{MARKER_VARIANT_LIST.map((v) => (
					<Button
						key={v}
						variant={variant === v ? "secondary" : "outline"}
						size="sm"
						aria-pressed={variant === v}
						onClick={() => {
							setVariant(v);
							log("variant", v);
						}}
					>
						{MARKER_SPECS[v].label}
					</Button>
				))}
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay", runKey + 1);
					}}
				>
					重绘
				</Button>
			</div>
		</div>
	);
}

export default function Demo() {
	const scenario = getCase();
	if (reference) return <ReferenceView slug={demo} scenario={scenario} />;
	switch (demo) {
		case "dia-text":
			return <DiaDemo scenario={scenario} />;
		case "morph-texts":
			return <MorphDemo scenario={scenario} />;
		case "reveal-text":
			return <RevealDemo scenario={scenario} />;
		case "shimmer-text":
			return <ShimmerDemo scenario={scenario} />;
		case "text-inertia":
			return <InertiaDemo scenario={scenario} />;
		case "text-loop":
			return <LoopDemo scenario={scenario} />;
		case "typewriter":
			return <TypewriterDemo scenario={scenario} />;
		case "typography":
			return <TypographyDemo scenario={scenario} />;
		case "marker":
			return <MarkerDemo scenario={scenario} />;
		default:
			return <DiaDemo scenario={scenario} />;
	}
}
