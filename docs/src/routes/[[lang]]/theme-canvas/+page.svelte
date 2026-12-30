<script lang="ts">
	import { onMount, tick } from "svelte";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import Matrix from "$lib/features/workbench/studio/matrix.svelte";
	import Overview from "$lib/features/workbench/studio/overview.svelte";
	import { workbenchChinese, wb } from "$lib/features/workbench/copy.js";
	import {
		toCanvas,
		initialExample,
		type Example,
		type StudioMessage,
		type View,
		type Scene,
	} from "$lib/features/workbench/studio/canvas.js";
	import { readTheme, flatten, themeCss } from "$lib/features/workbench/studio/theme.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import { UserConfig, UserConfigContext, parseUserConfigValue } from "$lib/user-config.svelte.js";

	UserConfigContext.set(new UserConfig(parseUserConfigValue({})));
	const loaders = {
		settings: () => import("$lib/registry/blocks/settings-01/+page.svelte"),
		issues: () => import("$lib/registry/blocks/my-issues-01/+page.svelte"),
		projects: () => import("$lib/registry/blocks/projects-01/+page.svelte"),
		composer: () => import("$lib/registry/blocks/new-issue-01/+page.svelte"),
		agent: () => import("$lib/registry/blocks/agent-01/+page.svelte"),
		dashboard: () => import("$lib/registry/blocks/dashboard-01/+page.svelte"),
	};
	let view = $state<View>("sample");
	let scene = $state<Scene>("settings");
	let example = $state.raw<Example>(initialExample);
	let viewport = $state<HTMLElement | null>(null);
	let ready = $state(false);
	let expected = -1;
	let fraction = 0;
	const zh = $derived(workbenchChinese());
	function inform(message: StudioMessage) {
		if (window.parent !== window) window.parent.postMessage(message, location.origin);
	}
	function change(patch: Partial<Example>) {
		example = { ...example, ...patch };
		inform({ kind: "change", patch });
	}
	function scrollToRatio() {
		if (!viewport) return;
		viewport.scrollTop = fraction * Math.max(0, viewport.scrollHeight - viewport.clientHeight);
		expected = viewport.scrollTop;
	}
	$effect(() => {
		const target = viewport;
		if (!target) return;
		function scroll() {
			if (!target || Math.abs(target.scrollTop - expected) < 0.5) return;
			expected = -1;
			const max = target.scrollHeight - target.clientHeight;
			if (max <= 0) return;
			fraction = Math.max(0, Math.min(1, target.scrollTop / max));
			inform({ kind: "scroll", fraction });
		}
		target.addEventListener("scroll", scroll, { passive: true });
		const observer = new ResizeObserver(scrollToRatio);
		if (target.firstElementChild) observer.observe(target.firstElementChild);
		return () => {
			target.removeEventListener("scroll", scroll);
			observer.disconnect();
		};
	});
	onMount(() => {
		const sheet = document.createElement("style");
		document.head.append(sheet);
		const root = document.documentElement;
		root.removeAttribute("data-theme");
		function receive(e: MessageEvent) {
			if (window.parent === window || e.source !== window.parent || e.origin !== location.origin)
				return;
			const parsed = toCanvas.safeParse(e.data);
			if (!parsed.success) return;
			const msg = parsed.data;
			switch (msg.kind) {
				case "connect":
					inform({ kind: "ready" });
					break;
				case "theme":
					root.classList.toggle("dark", msg.scheme === "dark");
					root.style.colorScheme = msg.scheme;
					sheet.textContent = themeCss(msg.base, {
						...readTheme(msg.base, true),
						...flatten(msg.override),
					});
					ready = true;
					break;
				case "view":
					if (view !== msg.view || scene !== msg.scene) {
						view = msg.view;
						scene = msg.scene;
						fraction = 0;
						void tick().then(scrollToRatio);
					}
					break;
				case "sample":
					example = msg.example;
					break;
				case "scroll":
					fraction = msg.fraction;
					void tick().then(scrollToRatio);
					break;
			}
		}
		window.addEventListener("message", receive);
		inform({ kind: "ready" });
		if (window === window.parent) ready = true;
		return () => {
			window.removeEventListener("message", receive);
			sheet.remove();
			root.style.removeProperty("color-scheme");
		};
	});
</script>

<svelte:head
	><title>{wb("主题画布", "Theme canvas")} · Valar</title><meta
		name="robots"
		content="noindex"
	/></svelte:head
>
<Tooltip.Provider>
	<ScrollArea
		bind:viewportRef={viewport}
		appearance="settings"
		type="hover"
		overscroll="contain"
		viewportLabel={wb("预览画布", "Preview canvas")}
		class="h-dvh w-full bg-background text-foreground"
	>
		{#if ready}
			<svelte:element
				this={view === "scenes" && scene === "dashboard" ? "div" : "main"}
				data-view={view}
				data-scene={view === "scenes" ? scene : undefined}
				class="mx-auto min-h-dvh w-full max-w-[1480px] p-[14px] sm:p-[22px] xl:p-[28px]"
			>
				{#if view === "sample" || view === "overview"}
					<Overview compact={view === "sample"} {example} {change} />
				{:else if view === "matrix"}
					<Matrix {example} {change} />
				{:else}
					{#await loaders[scene]()}
						<p role="status" class="p-4 text-sm">{wb("正在打开场景…", "Opening scene…")}</p>
					{:then module}
						{@const Block = module.default}
						<Block chinese={zh} />
					{:catch}
						<p role="alert">
							{wb("场景加载失败，请刷新。", "Could not load the scene. Please refresh.")}
						</p>
					{/await}
				{/if}
			</svelte:element>
		{/if}
	</ScrollArea>
</Tooltip.Provider>
