<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import LiveWaveform from "../../elevenlabs/live-waveform.svelte";

	let active = $state(false);
	let processing = $state(true);
	let mode = $state<"static" | "scrolling">("static");

	function handleToggleActive() {
		active = !active;
		if (active) {
			processing = false;
		}
	}

	function handleToggleProcessing() {
		processing = !processing;
		if (processing) {
			active = false;
		}
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Live Audio Waveform", "实时音频波形")}</Card.Title>
		<Card.Description>
			{previewCopy(
				"Real-time microphone input visualization with audio reactivity",
				"实时显示随麦克风输入变化的波形"
			)}
		</Card.Description>
	</Card.Header>
	<Card.Content>
		<LiveWaveform
			{active}
			{processing}
			height={80}
			barWidth={3}
			barGap={2}
			{mode}
			fadeEdges={true}
			barColor="gray"
			historySize={120}
		/>
	</Card.Content>
	<Card.Footer class="gap-2">
		<Button size="sm" variant={active ? "default" : "outline"} onclick={handleToggleActive}>
			{active
				? previewCopy("Stop Listening", "停止聆听")
				: previewCopy("Start Listening", "开始聆听")}
		</Button>
		<Button size="sm" variant={processing ? "default" : "outline"} onclick={handleToggleProcessing}>
			{processing
				? previewCopy("Stop Processing", "停止处理")
				: previewCopy("Start Processing", "开始处理")}
		</Button>
		<Button
			size="sm"
			variant="outline"
			onclick={() => (mode = mode === "static" ? "scrolling" : "static")}
		>
			{mode === "static" ? previewCopy("Static", "静态") : previewCopy("Scrolling", "滚动")}
		</Button>
	</Card.Footer>
</Card.Root>
