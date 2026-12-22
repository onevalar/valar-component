<script>
	import { onMount } from "svelte";
	let { settings } = $props();
	let narrow = $state(false);
	let panes = $state([]);
	let errors = $state(["加载中", "加载中"]);
	function render(i, input) {
		const child = panes[i]?.contentWindow;
		if (!child?.setFixture) return;
		try {
			child.setFixture(input, input.name);
			errors[i] = child.document.body.dataset.status === "ready" ? "" : "渲染失败";
		} catch (error) {
			errors[i] = String(error);
		}
	}
	$effect(() => {
		const input = $state.snapshot(settings);
		for (const i of [0, 1]) render(i, input);
	});
	onMount(() => {
		const timeout = setTimeout(() => {
			for (const i of [0, 1])
				if (!panes[i].contentWindow.setFixture) errors[i] = "加载失败，请检查构建及浏览器控制台";
		}, 15000);
		return () => clearTimeout(timeout);
	});
</script>

<div class="pair">
	{#each ["上游组件 · React 19.2.3", "Valar · Svelte 5.57.2"] as title, i (title)}
		<section>
			<h3>{title} <small>{errors[i] || "已挂载"}</small></h3>
			<iframe
				{title}
				class:narrow
				bind:this={panes[i]}
				src={i ? "./target.html" : "./original.html"}
				onload={() => render(i, $state.snapshot(settings))}
			></iframe>
		</section>
	{/each}
</div>
<label><input type="checkbox" bind:checked={narrow} /> 320 px 窄屏</label>
<p>
	两侧均为本地示例，共用参数，独立计时。左侧运行上游 React
	组件（d25a1ec），并非官网页面。点击只影响当前一侧。
</p>

<style>
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}
	h3 {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 0;
		padding: 14px;
		font-size: 14px;
	}
	iframe {
		display: block;
		border: none;
		width: 100%;
		height: 340px;
		margin: auto;
	}
	.narrow {
		max-width: 320px;
	}
	small,
	p,
	label {
		font-size: 12px;
		color: var(--fx-muted);
		font-weight: 400;
		overflow-wrap: anywhere;
	}
	label {
		display: block;
		margin: 12px 0;
	}
	@media (max-width: 760px) {
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
