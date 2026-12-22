<script lang="ts">
	import { untrack } from "svelte";
	import type { CardGeom, ImageMeltOptions } from "./image-melt.js";

	let {
		a,
		b,
		srcA,
		srcB,
		opts,
		width,
		height,
	}: {
		a: CardGeom;
		b: CardGeom;
		srcA: string;
		srcB: string;
		opts: Required<ImageMeltOptions>;
		width: number;
		height: number;
	} = $props();
	const id = $props.id();
	const uid = `lgm-${id}`;
	const {
		blur: gooBlur,
		contrast,
		reach,
		fade,
		warp,
		mix,
		mixBlur,
		gravity,
		waviness,
	} = $derived(opts);
	const ca = $derived({ x: a.x + a.w / 2, y: a.y + a.h / 2 });
	const cb = $derived({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
	const gap = $derived(
		Math.max(
			0,
			Math.hypot(
				Math.max(Math.abs(ca.x - cb.x) - (a.w + b.w) / 2, 0),
				Math.max(Math.abs(ca.y - cb.y) - (a.h + b.h) / 2, 0)
			)
		)
	);
	const near = $derived(Math.max(0, Math.min(1, 1 - gap / Math.max(8, gooBlur * 2.6))));
	const proxTarget = $derived(near * near * (3 - 2 * near));
	let prox = $state(untrack(() => proxTarget));
	$effect(() => {
		const target = proxTarget;
		let last = performance.now();
		function tick(now: number) {
			const dt = Math.min(0.05, (now - last) / 1000);
			last = now;
			prox += (target - prox) * (1 - Math.exp(-14 * dt));
			if (Math.abs(prox - target) < 0.004) prox = target;
			else raf = requestAnimationFrame(tick);
		}
		let raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	const {
		intercept,
		rA,
		rB,
		seam,
		tanHalf,
		seamDeg,
		mixAmt,
		blurEff,
		warpEff,
		colorBlur,
		edgeSoft,
		gA,
		gB,
	} = $derived.by(() => {
		const intercept = Math.round((0.5 - contrast * (5 / 12)) * 100) / 100;
		const rA = (Math.hypot(a.w, a.h) / 2) * reach * prox;
		const rB = (Math.hypot(b.w, b.h) / 2) * reach * prox;
		const seam = { x: (ca.x + cb.x) / 2, y: (ca.y + cb.y) / 2 };
		const dxc = cb.x - ca.x;
		const dyc = cb.y - ca.y;
		const dc = Math.max(1e-3, Math.hypot(dxc, dyc));
		const tx = -dyc / dc;
		const ty = dxc / dc;
		const ovx = Math.max(0, (a.w + b.w) / 2 - Math.abs(dxc));
		const ovy = Math.max(0, (a.h + b.h) / 2 - Math.abs(dyc));
		const tanHalf = 0.5 * (ovx * Math.abs(tx) + ovy * Math.abs(ty)) * prox;
		const seamDeg = Math.round((Math.atan2(ty, tx) * 180) / Math.PI);
		const mixAmt = Math.round(mix * prox * 100) / 100;
		const blurEff = Math.round((2 + (gooBlur - 2) * prox) * 10) / 10;
		const warpEff = Math.round(warp * prox * 10) / 10;
		const colorBlur = Math.round(blurEff * 2.5 * 10) / 10;
		const edgeSoft = Math.round((0.4 + (2 + gooBlur * 0.8) * prox) * 10) / 10;

		const gA = `translate(${a.x}, ${a.y})`;
		const gB = `translate(${b.x}, ${b.y})`;
		return {
			intercept,
			rA,
			rB,
			seam,
			tanHalf,
			seamDeg,
			mixAmt,
			blurEff,
			warpEff,
			colorBlur,
			edgeSoft,
			gA,
			gB,
		};
	});
</script>

<svg
	aria-hidden="true"
	focusable="false"
	data-gooey-imagemelt=""
	{width}
	{height}
	viewBox={`0 0 ${width} ${height}`}
	style="position:absolute;inset:0;overflow:visible;pointer-events:none"
>
	<defs>
		<!-- The pattern origin is already in the translated group space. -->
		<pattern id={`${uid}-pa`} patternUnits="userSpaceOnUse" width={a.w} height={a.h}>
			<image href={srcA} width={a.w} height={a.h} preserveAspectRatio="xMidYMid slice" />
		</pattern>
		<pattern id={`${uid}-pb`} patternUnits="userSpaceOnUse" width={b.w} height={b.h}>
			<image href={srcB} width={b.w} height={b.h} preserveAspectRatio="xMidYMid slice" />
		</pattern>
		<filter
			id={`${uid}-goo`}
			x="-15%"
			y="-15%"
			width="130%"
			height="130%"
			color-interpolation-filters="sRGB"
		>
			<feGaussianBlur in="SourceGraphic" stdDeviation={blurEff} result="b" />
			<feColorMatrix
				in="b"
				type="matrix"
				values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${contrast} ${intercept}`}
				result="goo"
			/>
			<feGaussianBlur in="SourceGraphic" stdDeviation={colorBlur} result="bc" />
			<feComposite in="bc" in2="goo" operator="in" result="mix" />
			<feTurbulence
				type="fractalNoise"
				baseFrequency={(2 + waviness * 1.2) / 1000}
				numOctaves="2"
				seed="4"
				result="wn"
			/>
			<feDisplacementMap
				in="mix"
				in2="wn"
				scale={warpEff}
				xChannelSelector="R"
				yChannelSelector="G"
				result="warped"
			/>
			<!-- Self-composite before restoring the anti-aliased edge. -->
			<feComposite in="warped" in2="warped" operator="over" result="s1" />
			<feComposite in="s1" in2="s1" operator="over" result="s2" />
			<feComposite in="s2" in2="s2" operator="over" result="solid" />
			<feGaussianBlur in="solid" stdDeviation="0.6" />
		</filter>
		<filter id={`${uid}-soft`} x="-60%" y="-60%" width="220%" height="220%">
			<feGaussianBlur stdDeviation={fade} />
		</filter>
		{#if mixAmt > 0.01}
			<filter
				id={`${uid}-marble`}
				x="-25%"
				y="-25%"
				width="150%"
				height="150%"
				color-interpolation-filters="sRGB"
			>
				<feGaussianBlur in="SourceGraphic" stdDeviation={mixBlur} result="c" />
				<feTurbulence
					type="fractalNoise"
					baseFrequency="0.011"
					numOctaves="2"
					seed="5"
					result="n1"
				/>
				<feDisplacementMap
					in="c"
					in2="n1"
					scale={mixAmt * 90}
					xChannelSelector="R"
					yChannelSelector="G"
					result="d1"
				/>
				<feTurbulence
					type="fractalNoise"
					baseFrequency="0.019"
					numOctaves="2"
					seed="11"
					result="n2"
				/>
				<feDisplacementMap
					in="d1"
					in2="n2"
					scale={mixAmt * 50}
					xChannelSelector="R"
					yChannelSelector="G"
					result="d2"
				/>
				<feComposite in="d2" in2="d2" operator="over" result="m1" />
				<feComposite in="m1" in2="m1" operator="over" result="m2" />
				<feGaussianBlur in="m2" stdDeviation="0.6" result="marble" />
				<feGaussianBlur in="SourceGraphic" stdDeviation={blurEff} result="mb" />
				<feColorMatrix
					in="mb"
					type="matrix"
					values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${contrast} ${intercept}`}
					result="mg"
				/>
				<feTurbulence
					type="fractalNoise"
					baseFrequency={(2 + waviness * 1.2) / 1000}
					numOctaves="2"
					seed="4"
					result="mwn"
				/>
				<feDisplacementMap
					in="mg"
					in2="mwn"
					scale={warpEff}
					xChannelSelector="R"
					yChannelSelector="G"
					result="mshape"
				/>
				<feComposite in="marble" in2="mshape" operator="in" />
			</filter>
			<mask id={`${uid}-marblemask`} maskUnits="userSpaceOnUse" x="0" y="0" {width} {height}>
				<g filter={`url(#${uid}-soft)`}>
					<ellipse
						cx={seam.x}
						cy={seam.y}
						rx={(rA + rB) / 2 + tanHalf}
						ry={((rA + rB) / 2) * gravity}
						transform={`rotate(${seamDeg}, ${seam.x}, ${seam.y})`}
						fill="#fff"
					/>
				</g>
			</mask>
		{/if}
		<filter id={`${uid}-edge`} x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation={edgeSoft} />
		</filter>
		<!-- Erase a soft ellipse at the seam on each crisp face. -->
		<mask id={`${uid}-ma`} maskUnits="userSpaceOnUse" x="0" y="0" {width} {height}>
			<g filter={`url(#${uid}-edge)`}>
				<g transform={gA}>
					<rect width={a.w} height={a.h} rx={a.r} fill="#fff" />
				</g>
			</g>
			<g filter={`url(#${uid}-soft)`}>
				<ellipse
					cx={seam.x}
					cy={seam.y}
					rx={rB + tanHalf}
					ry={rB}
					transform={`rotate(${seamDeg}, ${seam.x}, ${seam.y})`}
					fill="#000"
				/>
			</g>
		</mask>
		<mask id={`${uid}-mb`} maskUnits="userSpaceOnUse" x="0" y="0" {width} {height}>
			<g filter={`url(#${uid}-edge)`}>
				<g transform={gB}>
					<rect width={b.w} height={b.h} rx={b.r} fill="#fff" />
				</g>
			</g>
			<g filter={`url(#${uid}-soft)`}>
				<ellipse
					cx={seam.x}
					cy={seam.y}
					rx={rA + tanHalf}
					ry={rA}
					transform={`rotate(${seamDeg}, ${seam.x}, ${seam.y})`}
					fill="#000"
				/>
			</g>
		</mask>
	</defs>

	<!-- Molten layer -->
	<g filter={`url(#${uid}-goo)`}>
		<g transform={gA}><rect width={a.w} height={a.h} rx={a.r} fill={`url(#${uid}-pa)`} /></g>
		<g transform={gB}><rect width={b.w} height={b.h} rx={b.r} fill={`url(#${uid}-pb)`} /></g>
	</g>

	{#if mixAmt > 0.01}
		<g mask={`url(#${uid}-marblemask)`}>
			<g filter={`url(#${uid}-marble)`}>
				<g transform={gA}><rect width={a.w} height={a.h} rx={a.r} fill={`url(#${uid}-pa)`} /></g>
				<g transform={gB}><rect width={b.w} height={b.h} rx={b.r} fill={`url(#${uid}-pb)`} /></g>
			</g>
		</g>
	{/if}

	<!-- Crisp layer -->
	<g mask={`url(#${uid}-ma)`}>
		<g transform={gA}><rect width={a.w} height={a.h} rx={a.r} fill={`url(#${uid}-pa)`} /></g>
	</g>
	<g mask={`url(#${uid}-mb)`}>
		<g transform={gB}><rect width={b.w} height={b.h} rx={b.r} fill={`url(#${uid}-pb)`} /></g>
	</g>
</svg>
