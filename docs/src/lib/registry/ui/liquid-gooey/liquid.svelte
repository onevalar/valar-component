<script lang="ts">
	import { onMount } from "svelte";
	import MeltPair from "./melt-pair.svelte";
	import { setGooeyContext } from "./context.js";
	import {
		createImageMeltRegistry,
		geomKey,
		readGeom,
		type ImageMeltEntry,
		type CardGeom,
	} from "./image-melt.js";
	import { ObserveEngine } from "./observer.js";
	import { parseShadow } from "./shadow.js";
	import type { LiquidProps } from "./tuning.js";

	let ref = $state<HTMLDivElement | null>(null);
	let {
		ref: externalRef = $bindable(null),
		blur = 6,
		contrast = 18,
		fill = "#fff",
		shadow,
		filterPadding = 24,
		waviness = 0,
		wavinessFreq = 0.018,
		filter,
		style,
		children,
		...rest
	}: LiquidProps = $props();
	const id = $props.id();
	const filterId = `gooey-${id}`;
	let portal = $state<SVGGElement>();
	let meltPortal = $state<SVGGElement>();
	let width = $state(0);
	let height = $state(0);
	const engine = new ObserveEngine(() => ref);
	const imageMelt = createImageMeltRegistry();
	setGooeyContext({
		get group() {
			return ref;
		},
		get portal() {
			return portal;
		},
		get meltPortal() {
			return meltPortal;
		},
		get fill() {
			return fill;
		},
		engine,
		imageMelt,
	});
	$effect(() => {
		engine.gooBlur = blur;
		engine.wake();
	});

	let pair = $state.raw<ImageMeltEntry[]>([]);
	let geometry = $state.raw<{ a: CardGeom; b: CardGeom } | null>(null);
	onMount(() => {
		const update = () => {
			pair = imageMelt.entries().slice(0, 2);
		};
		update();
		const unsubscribe = imageMelt.subscribe(update);
		return () => {
			unsubscribe();
			engine.dispose();
		};
	});
	$effect(() => {
		const [first, second] = pair;
		const group = ref;
		if (!first || !second || !group) {
			geometry = null;
			return;
		}
		let last = "";
		function tick() {
			const a = readGeom(group!, first.el);
			const b = readGeom(group!, second.el);
			const key = `${geomKey(a)}|${geomKey(b)}`;
			if (key !== last) {
				last = key;
				geometry = { a, b };
			}
			raf = requestAnimationFrame(tick);
		}
		let raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	const shadows = $derived(parseShadow(shadow));
	// Keep ordinary drop shadows on the compositor. Only spread and inset
	// layers need additional passes through the SVG rasterizer.
	const layers = $derived(shadows.filter((s) => s.inset || s.spread !== 0));
	const cssShadow = $derived(
		shadows
			.filter((s) => !s.inset && !s.spread)
			.map((s) => `drop-shadow(${s.x}px ${s.y}px ${s.blur}px ${s.color})`)
			.join(" ")
	);
	const extent = $derived(
		layers.reduce(
			(m, s) =>
				Math.max(m, Math.max(Math.abs(s.x), Math.abs(s.y)) + s.blur * 1.5 + Math.max(0, s.spread)),
			0
		)
	);
	const pad = $derived(Math.ceil(blur * 3 + extent + filterPadding));
	const region = $derived({ x: -pad, y: -pad, width: width + pad * 2, height: height + pad * 2 });
	const intercept = $derived(Math.round((0.5 - contrast * (5 / 12)) * 100) / 100);
	const layerStyle =
		"position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;";
</script>

<div
	{...rest}
	bind:this={() => ref, (node) => { ref = externalRef = node; }}
	bind:offsetWidth={width}
	bind:offsetHeight={height}
	style="position:relative;isolation:isolate;{style ?? ''}"
>
	<svg
		aria-hidden="true"
		focusable="false"
		data-gooey-svg=""
		style="{layerStyle}z-index:-1;will-change:filter,transform"
		style:filter={cssShadow || undefined}
	>
		<defs>
			<filter
				id={filterId}
				filterUnits="userSpaceOnUse"
				{...region}
				color-interpolation-filters="sRGB"
			>
				{#if filter}
					{@html filter}
				{:else}
					<feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
					<feColorMatrix
						in="blur"
						type="matrix"
						values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${contrast} ${intercept}`}
						result="goo"
					/>
					<feComposite
						in="SourceGraphic"
						in2="goo"
						operator="atop"
						result={waviness > 0 ? "shape-raw" : "shape"}
					/>
					{#if waviness > 0}
						<feTurbulence
							type="fractalNoise"
							baseFrequency={wavinessFreq}
							numOctaves={2}
							seed="7"
							result="wave-noise"
						/>
						<feDisplacementMap
							in="shape-raw"
							in2="wave-noise"
							scale={waviness * 2}
							xChannelSelector="R"
							yChannelSelector="G"
							result="shape"
						/>
					{/if}
					{#if layers.length}
						<feColorMatrix
							in="shape"
							type="matrix"
							values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 60 -29.5"
							result="bin"
						/>
						{#each layers as s, i}
							{@const key = `s${i}`}
							{@const spread = s.spread ? `${key}-sp` : "bin"}
							{@const offset = s.x !== 0 || s.y !== 0}
							{@const beforeBlur = s.inset && offset ? `${key}-o` : spread}
							{@const afterBlur = s.blur > 0 ? `${key}-b` : beforeBlur}
							{#if s.spread}
								<feMorphology
									in="bin"
									operator={s.spread > 0 === s.inset ? "erode" : "dilate"}
									radius={Math.abs(s.spread)}
									result={spread}
								/>
							{/if}
							{#if s.inset && offset}
								<feOffset in={spread} dx={s.x} dy={s.y} result={beforeBlur} />
							{/if}
							{#if s.blur > 0}
								<feGaussianBlur in={beforeBlur} stdDeviation={s.blur / 2} result={afterBlur} />
							{/if}
							{#if s.inset}
								<feComposite in="bin" in2={afterBlur} operator="out" result={`${key}-band`} />
							{:else if offset}
								<feOffset in={afterBlur} dx={s.x} dy={s.y} result={`${key}-o`} />
							{/if}
							<feFlood flood-color={s.color} result={`${key}-c`} />
							<feComposite
								in={`${key}-c`}
								in2={s.inset ? `${key}-band` : offset ? `${key}-o` : afterBlur}
								operator="in"
								result={key}
							/>
						{/each}
						<feMerge>
							{#each layers as _, i}
								{@const j = layers.length - 1 - i}
								{#if !layers[j].inset}<feMergeNode in={`s${j}`} />{/if}
							{/each}
							<feMergeNode in="shape" />
							{#each layers as s, i}
								{#if s.inset}<feMergeNode in={`s${i}`} />{/if}
							{/each}
						</feMerge>
					{/if}
				{/if}
			</filter>
		</defs>
		<g id={`${filterId}-sil`} bind:this={portal} filter={`url(#${filterId})`} style:fill />
	</svg>
	<svg aria-hidden="true" focusable="false" data-gooey-overlay="" style="{layerStyle}z-index:9999">
		<defs>
			<mask id={`${filterId}-meltmask`} maskUnits="userSpaceOnUse" {...region}>
				<use href={`#${filterId}-sil`} />
			</mask>
		</defs>
		<g mask={`url(#${filterId}-meltmask)`}><g bind:this={meltPortal} /></g>
	</svg>
	{@render children?.()}
	{#if geometry && pair.length === 2}
		<MeltPair
			{...geometry}
			srcA={pair[0].src}
			srcB={pair[1].src}
			opts={pair[0].opts}
			{width}
			{height}
		/>
	{/if}
</div>
