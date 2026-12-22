<script lang="ts">
	import { untrack } from "svelte";
	import MirroredItem from "./mirrored-item.svelte";
	import { useGooeyContext } from "./context.js";
	import { normalizeRadius } from "./geometry.js";
	import { IMAGE_MELT_DEFAULTS } from "./image-melt.js";
	import { EVOLVE_DEFAULTS, MOVE_DEFAULTS, type BlendConfig } from "./observer.js";
	import {
		mapBend,
		mapDissolve,
		mapMorphSprings,
		mapMove,
		type LiquidItemProps,
		type DissolveOptions,
	} from "./tuning.js";

	let {
		effect: mode = "morph",
		morph,
		move,
		bend,
		melt,
		dissolve,
		observe,
		radius,
		class: className,
		style,
		children,
		...motion
	}: LiquidItemProps = $props();
	const ctx = useGooeyContext();
	const melting = $derived(mode === "melt");
	const moving = $derived(mode === "move" || mode === "bend");
	const shape = $derived(mode === "morph" && !!morph?.shape);
	const advanced = $derived(mode === "morph" ? morph?.advanced : undefined);
	const contact = $derived(mode === "morph" && dissolve !== undefined && dissolve !== false);
	const observed = $derived(!melting && !!(observe || moving || shape || contact));
	let host = $state<HTMLSpanElement>();
	let target = $state<HTMLElement | null>(null);
	let image = $state<string>();
	const dev = (import.meta as { env?: { DEV?: boolean } }).env?.DEV;

	$effect(() => {
		if (dev && mode === "move" && dissolve !== undefined && dissolve !== false) {
			console.warn(
				'[liquid-gooey] `dissolve` is ignored with effect="move": use it on a morph item.'
			);
		}
	});

	// Snippets may mount late or replace their first child without changing props.
	$effect(() => {
		const node = host;
		if (!node) return;
		const detectImage = melting;
		const read = () => {
			const el = node.firstElementChild as HTMLElement | null;
			target = el;
			image = detectImage
				? (el?.querySelector("img")?.src ?? (el as HTMLImageElement | null)?.src)
				: undefined;
		};
		read();
		const observer = new MutationObserver(read);
		observer.observe(
			node,
			detectImage
				? { childList: true, subtree: true, attributeFilter: ["src"] }
				: { childList: true }
		);
		return () => {
			observer.disconnect();
			target = null;
			image = undefined;
		};
	});

	const src = $derived(melt?.src ?? image);
	const hasSource = $derived(!!src);
	const meltOpts = $derived({ ...IMAGE_MELT_DEFAULTS, ...melt });
	$effect(() => {
		const el = target;
		if (!melting || !el) return;
		if (!hasSource) {
			if (dev) {
				console.warn(
					'[liquid-gooey] effect="melt" needs an image: pass melt={{ src }} or put an <img> inside the item.'
				);
			}
			return;
		}
		let previous = el.style.opacity;
		el.style.opacity = "0";
		// A dynamic style string on the child replaces cssText during dragging.
		const opacity = new MutationObserver(() => {
			if (el.style.opacity === "0") return;
			previous = el.style.opacity;
			el.style.opacity = "0";
		});
		opacity.observe(el, { attributeFilter: ["style"] });
		// Accessors keep the original pair order when tuning or sources change.
		const unregister = ctx.imageMelt.register({
			el,
			get src() {
				return src ?? "";
			},
			get opts() {
				return meltOpts;
			},
		});
		return () => {
			opacity.disconnect();
			el.style.opacity = previous;
			unregister();
		};
	});

	const dynamics = $derived(
		shape || moving
			? {
					evolve: shape,
					move: moving,
					evolveOpts: { ...EVOLVE_DEFAULTS, ...mapMorphSprings(morph), ...advanced?.evolve },
					moveOpts: { ...MOVE_DEFAULTS, ...(mode === "bend" ? mapBend(bend) : mapMove(move)) },
				}
			: undefined
	);
	const options: DissolveOptions = $derived(typeof dissolve === "object" ? dissolve : {});
	const blendParams = $derived.by(() => {
		if (!contact) return;
		const defaults = mapDissolve(typeof dissolve === "number" ? dissolve : true);
		const {
			blur = 8,
			warp = 26,
			pull = 4,
			range,
			zone,
			mix = 0,
			gravity = 60,
			taper = 1,
			warpFreq = 1.7,
			flowSpeed = 22,
			warpStyle = "fractalNoise",
			detail = 2,
			surface,
		} = { ...defaults, ...options };
		return {
			blur,
			warp,
			pull,
			range,
			zone,
			mix,
			gravity,
			taper,
			warpFreq,
			flowSpeed,
			warpStyle,
			detail,
			surface,
		};
	});
	const live = $derived({
		active: options.active !== false,
		releaseMs: options.releaseMs ?? 110,
		fadeMs: options.fadeMs,
		strength:
			options.strength ?? mapDissolve(typeof dissolve === "number" ? dissolve : true).strength,
		sink: options.sink,
		seamBlur: options.seamBlur,
	});
	const config = $derived({
		radius: radius == null ? undefined : normalizeRadius(radius)[0],
		blobInset: advanced?.blobInset,
		bridgeGrow: advanced?.bridgeGrow,
		dynamics,
	});
	// Drag state, fade, strength and release update the live engine, not its
	// expensive SVG structure. Only a change in seam presence needs a rebuild.
	const structuralKey = $derived(
		JSON.stringify([config, blendParams, contact && (options.seamBlur ?? 1) > 0])
	);
	$effect(() => {
		const portal = ctx.portal;
		const overlay = ctx.meltPortal;
		const el = target;
		if (!observed || !portal || !overlay || !el || !ctx.group) return;
		void structuralKey;
		const blob = document.createElementNS("http://www.w3.org/2000/svg", "rect");
		blob.style.cssText = "will-change:transform;transform-box:fill-box;transform-origin:center";
		portal.append(blob);
		const params = untrack(() => blendParams);
		let blend: BlendConfig | undefined;
		if (params) {
			const layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
			layer.setAttribute("opacity", "0");
			overlay.append(layer);
			blend = { ...params, host: layer, ...untrack(() => live) };
		}
		const remove = untrack(() => ctx.engine.add({ target: el, blob, blend, ...config }));
		$effect(() => {
			if (blend) {
				Object.assign(blend, live);
				ctx.engine.wake();
			}
		});
		return () => {
			remove();
			blob.remove();
			blend?.host.remove();
		};
	});
</script>

{#if melting || observed}
	<span
		bind:this={host}
		class={melting ? undefined : className}
		style="display:contents;{melting ? '' : (style ?? '')}"
	>
		{@render children?.()}
	</span>
{:else}
	<MirroredItem {...motion} {radius} class={className} {style} {children} />
{/if}
