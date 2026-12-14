import { useState } from "react";
import { demo, log } from "../../../fixture";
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
	type MarkerVariant,
} from "../../../groups/text/logic";
import "../../../groups/text/styles.css";
import { DiaText } from "../../registry/dia-text";
import { Marker } from "../../registry/marker";
import { MorphText } from "../../registry/morph-texts";
import { RevealText } from "../../registry/reveal-text";
import { TextShimmer } from "../../registry/shimmer-text";
import TextInertia from "../../registry/text-inertia";
import { TextLoop } from "../../registry/text-loop";
import TextTypewriter from "../../registry/typewriter";
import {
	Typography,
	TYPOGRAPHY_GROUPS,
	TYPOGRAPHY_SAMPLE_TEXT,
	TYPOGRAPHY_VARIANT_META,
	type TypographyVariant,
} from "../../registry/typography";

function DiaDemo({ scenario }: { scenario: string }) {
	const [runKey, setRunKey] = useState(0);
	const isMulti = scenario === "multi" || scenario === "fixed";
	const isEmpty = scenario === "empty";
	return (
		<div className="vt-stage">
			{isEmpty ? (
				<div className="vt-empty">空文本</div>
			) : (
				<div style={{ fontSize: "clamp(20px, 5vw, 28px)", fontWeight: 600 }}>
					<DiaText
						key={runKey}
						text={isMulti ? DIA_MULTI_TEXTS : DIA_SINGLE_TEXT}
						repeat={isMulti}
						fixedWidth={scenario === "fixed"}
						triggerOnView={false}
						duration={1.4}
						repeatDelay={0.9}
					/>
				</div>
			)}
			<div className="vt-controls">
				<button
					type="button"
					className="vt-btn"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay", runKey + 1);
					}}
				>
					重播
				</button>
			</div>
		</div>
	);
}

function MorphDemo({ scenario }: { scenario: string }) {
	const [runKey, setRunKey] = useState(0);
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
				key={runKey}
				words={MORPH_WORDS}
				interval={scenario === "paused" ? 60000 : 2600}
				subtext={MORPH_SUBTEXT}
				fontSize="clamp(28px, 8vw, 44px)"
				fontFamily="inherit"
			/>
			<div className="vt-controls">
				<button
					type="button"
					className="vt-btn"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay", runKey + 1);
					}}
				>
					重播
				</button>
			</div>
		</div>
	);
}

function RevealDemo({ scenario }: { scenario: string }) {
	const [runKey, setRunKey] = useState(0);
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
			<div style={{ fontSize: "clamp(18px, 4.5vw, 24px)", fontWeight: 600, lineHeight: 1.3 }}>
				<RevealText
					key={`${runKey}-${split}`}
					text={scenario === "multiline" ? REVEAL_MULTI_LINES : REVEAL_SINGLE_LINE}
					split={split}
					stagger={split === "char" ? 0.03 : 0.09}
				/>
			</div>
			<div className="vt-controls">
				<button
					type="button"
					className="vt-btn"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay", runKey + 1);
					}}
				>
					重播
				</button>
				<button
					type="button"
					className="vt-btn"
					aria-pressed={split === "char"}
					onClick={() => {
						const next = split === "word" ? "char" : "word";
						setSplit(next);
						log("split", next);
					}}
				>
					{split === "word" ? "切按字" : "切按词"}
				</button>
			</div>
		</div>
	);
}

function ShimmerDemo({ scenario }: { scenario: string }) {
	const [duration, setDuration] = useState(scenario === "fast" ? 1 : 2);
	const spread = scenario === "wide" ? 4 : 2;
	return (
		<div className="vt-stage">
			<div style={{ fontSize: 18, fontWeight: 500 }}>
				<TextShimmer key={`${duration}-${spread}`} duration={duration} spread={spread}>
					{SHIMMER_TEXT}
				</TextShimmer>
			</div>
			<div className="vt-controls">
				{[
					{ label: "慢速", value: 3.2 },
					{ label: "标准", value: 2 },
					{ label: "快速", value: 1 },
				].map((item) => (
					<button
						key={item.label}
						type="button"
						className="vt-btn"
						aria-pressed={duration === item.value}
						onClick={() => {
							setDuration(item.value);
							log("duration", item.value);
						}}
					>
						{item.label}
					</button>
				))}
			</div>
		</div>
	);
}

function InertiaDemo({ scenario }: { scenario: string }) {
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
			<div style={{ fontSize: "clamp(20px, 5vw, 26px)", fontWeight: 600, padding: "18px 8px" }}>
				<TextInertia text={INERTIA_TEXT} intensity={intensity} />
			</div>
			<p className="vt-muted">指针划过词语触发惯性偏移与弹簧回弹</p>
		</div>
	);
}

function LoopDemo({ scenario }: { scenario: string }) {
	if (scenario === "empty") {
		return (
			<div className="vt-stage">
				<TextLoop>{[]}</TextLoop>
				<div className="vt-empty">空列表</div>
			</div>
		);
	}
	return (
		<div className="vt-stage">
			<div className="vt-loop-sentence">
				<span>Built for</span>
				<TextLoop
					interval={scenario === "paused" ? 60 : 1.5}
					onIndexChange={(idx) => log("index", idx)}
				>
					{LOOP_ITEMS.map((item) => (
						<span key={item} style={{ color: "var(--primary)", fontWeight: 600 }}>
							{item}
						</span>
					))}
				</TextLoop>
			</div>
		</div>
	);
}

function TypewriterDemo({ scenario }: { scenario: string }) {
	const [runKey, setRunKey] = useState(0);
	const duration = scenario === "fast" ? 1.5 : 3;
	return (
		<div className="vt-stage">
			<div className="vt-typewriter">
				<TextTypewriter key={runKey} duration={duration}>
					{TYPEWRITER_TEXT}
				</TextTypewriter>
			</div>
			<div className="vt-controls">
				<button
					type="button"
					className="vt-btn"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay", runKey + 1);
					}}
				>
					重打
				</button>
			</div>
		</div>
	);
}

function TypographyDemo({ scenario }: { scenario: string }) {
	const initialVariant: TypographyVariant =
		scenario === "headings" ? "h4" : scenario === "body" ? "paragraph-md" : "h5";
	const [groupIdx, setGroupIdx] = useState(scenario === "body" ? 2 : 0);
	const [variant, setVariant] = useState<TypographyVariant>(initialVariant);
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
					<button
						key={g.label}
						type="button"
						className="vt-btn"
						aria-pressed={idx === groupIdx}
						onClick={() => {
							setGroupIdx(idx);
							const first = g.variants[0];
							setVariant(first);
							log("variant", first);
						}}
					>
						{g.label}
					</button>
				))}
			</div>
			<div className="vt-controls vt-controls--start">
				{group.variants.map((v) => (
					<button
						key={v}
						type="button"
						className="vt-btn"
						aria-pressed={v === variant}
						onClick={() => {
							setVariant(v);
							log("variant", v);
						}}
					>
						{v}
					</button>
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
					<button
						type="button"
						className="vt-btn"
						onClick={() => {
							setRunKey((k) => k + 1);
							log("replay", runKey + 1);
						}}
					>
						重绘
					</button>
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
				{MARKER_VARIANT_LIST.slice(0, 6).map((v) => (
					<button
						key={v}
						type="button"
						className="vt-btn"
						aria-pressed={variant === v}
						onClick={() => {
							setVariant(v);
							log("variant", v);
						}}
					>
						{MARKER_SPECS[v].label}
					</button>
				))}
				{MARKER_VARIANT_LIST.slice(6).map((v) => (
					<button
						key={v}
						type="button"
						className="vt-btn"
						aria-pressed={variant === v}
						onClick={() => {
							setVariant(v);
							log("variant", v);
						}}
					>
						{MARKER_SPECS[v].label}
					</button>
				))}
				<button
					type="button"
					className="vt-btn"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay", runKey + 1);
					}}
				>
					重绘
				</button>
			</div>
		</div>
	);
}

export default function Demo() {
	const scenario = getCase();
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
