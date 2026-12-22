<script lang="ts">
	import { actions, bend, dragFolder, folderPath, gooey, move } from "./gooey.js";
	import { Liquid } from "../../../registry/ui/liquid-gooey/index.js";
	import type { Settings } from "./fixtures.js";
	import "./gooey.css";

	let { settings, onValue }: { settings: Settings; onValue?: (value: number) => void } = $props();
	let open = $state(false);
	let closed = $state(false);
	let trigger: HTMLButtonElement;
	let value = $derived(settings.value);
	let scene = $derived(gooey(settings, open));

	function toggle() {
		closed = open;
		if (open) trigger.focus();
		open = !open;
	}
</script>

{#snippet icon(path: string)}
	<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d={path} /></svg>
{/snippet}

<div class="fx-gooey" data-reduced={settings.reduced} data-theme={settings.theme}>
	<div class="gg-cell" data-open={open} data-closed={closed}>
		<Liquid class="gg-menu" fill={scene.fill} shadow={scene.shadow}>
			<Liquid.Item class="gg-slot gg-main">
				<button
					type="button"
					bind:this={trigger}
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					onclick={toggle}
				>
					<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"
						><path d="M10 4V16M4 10H16" /></svg
					>
				</button>
			</Liquid.Item>
			{#each actions as action, i (action.label)}
				<Liquid.Item
					class="gg-slot"
					x={open ? action.x : 0}
					y={open ? action.y : 0}
					transition={scene.transition}
					delay={open ? i * 40 : 0}
				>
					<button
						type="button"
						aria-label={action.label}
						disabled={!open}
						onclick={toggle}
						style:--delay="{120 + i * 40}ms"
					>
						{@render icon(action.path)}
					</button>
				</Liquid.Item>
			{/each}
		</Liquid>
	</div>
	<div class="gg-cell">
		<Liquid class="gg-slider" fill={scene.thumb} shadow={scene.shadow}>
			<input
				type="range"
				aria-label="Demo slider"
				min="0"
				max="100"
				bind:value
				oninput={(event) => onValue?.(event.currentTarget.valueAsNumber)}
			/>
			<Liquid.Item observe effect={settings.reduced ? "morph" : "move"} {move}>
				<div class="gg-thumb" style:--value={value / 100}></div>
			</Liquid.Item>
		</Liquid>
	</div>
	<div class="gg-cell">
		<Liquid class="gg-folder" fill={scene.fill} shadow={scene.shadow}>
			<Liquid.Item observe effect={settings.reduced ? "morph" : "bend"} {bend}>
				<div class="gg-card" {@attach dragFolder}>
					<span>{@render icon(folderPath)}</span>
					<span>Gooey Project</span>
					<span>45 files</span>
				</div>
			</Liquid.Item>
		</Liquid>
	</div>
</div>
