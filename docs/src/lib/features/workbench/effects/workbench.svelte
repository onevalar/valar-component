<script lang="ts">
	import { onMount, type Component } from "svelte";
	import { effects, names, sourcePages, type Settings, type Effect } from "./fixtures.js";

	let {
		Preview,
		compare = false,
	}: {
		Preview: Component<{ settings: Settings; onValue?: (value: number) => void }>;
		compare?: boolean;
	} = $props();
	let name = $state<Effect>("border-beam");
	let theme = $state<Settings["theme"]>("dark");
	let variant = $state(0);
	let value = $state(100);
	let reduced = $state(false);
	let run = $state(0);
	const info = $derived(effects[name]);
	const settings = $derived({ name, theme, variant, value, reduced });

	function reset(next: Effect) {
		// Keep both comparison frames alive when switching between effects.
		if (!compare || next === name) run++;
		name = next;
		variant = name === "liquid-gooey" ? 1 : 0;
		value = {
			"distortion-waves": 0,
			"liquid-gooey": 45,
			"voice-ring": 100,
			"voice-glow": 100,
			"thinking-orbs": 50,
			"border-beam": 100,
			"metal-fx": 100,
			"img-fx": 100,
		}[name];
	}
	onMount(() => {
		reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
		function followHash() {
			const next = names.find((item) => location.hash === `#${item}`) ?? names[0];
			if (next !== name) reset(next);
		}
		followHash();
		window.addEventListener("hashchange", followHash);
		return () => window.removeEventListener("hashchange", followHash);
	});
</script>

<div class="bench" class:light={theme === "light"}>
	<div class="wrap">
		<header>
			<h1>Valar <span>/</span> {compare ? "动效对照" : "动效工作台"}</h1>
			<button onclick={() => (theme = theme === "dark" ? "light" : "dark")}
				>{theme === "dark" ? "浅色模式" : "深色模式"}</button
			>
		</header>
		<nav aria-label="动效组件">
			{#each names as item (item)}
				<button
					aria-pressed={item === name}
					data-effect={item}
					onclick={() => {
						reset(item);
						location.replace(`#${item}`);
					}}>{effects[item][1]}</button
				>
			{/each}
		</nav>
		<h2>{info[1]} <span>{info[0]}</span></h2>
		<a href={`https://libraries.dev/${sourcePages[name]}`} target="_blank" rel="noreferrer"
			>查看官网示例 ↗</a
		>
		<p>{info[4]}</p>
		<div class="controls">
			<label
				>样式 <select bind:value={variant}>
					{#each info[3] as option, i (option)}<option value={i}>{option}</option>{/each}
				</select></label
			>
			<label
				>{info[2]} <input type="range" min="0" max="100" bind:value />
				<output>{value}%</output></label
			>
			<label><input type="checkbox" bind:checked={reduced} /> 减少动态效果</label>
			<button onclick={() => reset(name)}>重置</button>
		</div>
		{#key run}<Preview {settings} onValue={(next) => (value = next)} />{/key}
		{#if !compare}
			<p>共享包入口</p>
			<code>import &#123; {info[0]} &#125; from "@valar/svelte-ui/{name}";</code>
		{/if}
	</div>
</div>

<style>
	.bench {
		--fx-muted: #aaaab4;
		--line: #323237;
		--control: #242429;
		--active: #d1caff;
		--text: #f2f2f5;
		--base: #18181c;
		color-scheme: dark;
		min-height: 100vh;
		background: var(--base);
		color: var(--text);
		font:
			14px/1.5 system-ui,
			sans-serif;
		accent-color: var(--active);
	}
	.light {
		color-scheme: light;
		--fx-muted: #61616e;
		--line: #dedee4;
		--control: #f4f4f7;
		--active: #5045b8;
		--text: #232329;
		--base: white;
	}
	.wrap {
		width: min(1080px, 92%);
		margin: auto;
		padding: 28px 0;
	}
	header,
	nav,
	.controls,
	label {
		display: flex;
		align-items: center;
		gap: 8px;
		flex-wrap: wrap;
	}
	header {
		justify-content: space-between;
		border-bottom: 1px solid var(--line);
		padding-bottom: 20px;
	}
	h1,
	h2,
	p {
		margin: 0;
	}
	h1 {
		font: 600 16px/1.4 system-ui;
	}
	span,
	p {
		color: var(--fx-muted);
		font-weight: 400;
	}
	h1 span {
		margin: 0 8px;
	}
	h2 {
		font: 600 24px/1.5 system-ui;
	}
	h2 span {
		font-size: 15px;
		margin-left: 6px;
	}
	p {
		margin: 6px 0 16px;
		font-size: 13px;
	}
	nav {
		margin: 20px 0 32px;
		gap: 4px;
	}
	button,
	select {
		background: var(--control);
		border: 1px solid var(--line);
		border-radius: 8px;
		color: inherit;
		min-height: 32px;
		font: 500 13px system-ui;
		padding: 5px 12px;
		cursor: pointer;
	}
	button {
		border-radius: 20px;
	}
	nav button {
		background: transparent;
		border-color: transparent;
		color: var(--fx-muted);
	}
	button:hover {
		color: var(--text);
		background: var(--control);
		border-color: var(--line);
	}
	nav button[aria-pressed="true"] {
		background: var(--active);
		color: var(--base);
	}
	button:focus-visible,
	select:focus-visible,
	input:focus-visible {
		outline: 2px solid var(--active);
		outline-offset: -2px;
	}
	.controls {
		padding: 12px 0;
		border-block: 1px solid var(--line);
		gap: 12px 24px;
		margin: 18px 0;
	}
	.controls button {
		margin-left: auto;
	}
	label {
		font-size: 13px;
	}
	input {
		margin: 0;
	}
	output {
		min-width: 38px;
		font-variant-numeric: tabular-nums;
	}
	code {
		font-size: 13px;
		overflow-wrap: anywhere;
	}
	a {
		color: var(--active);
		font-size: 13px;
	}
	.wrap :global(.fx-stage),
	.wrap :global(.pair section) {
		border: 1px solid var(--line);
		border-radius: 14px;
		overflow: hidden;
	}
	.wrap :global(.fx-stage) {
		margin-bottom: 24px;
		min-height: 380px;
	}
	@media (max-width: 600px) {
		nav {
			margin: 12px 0 18px;
		}
		nav button {
			padding: 4px 9px;
		}
		.controls {
			gap: 12px;
		}
		.wrap {
			padding-top: 16px;
		}
	}
</style>
