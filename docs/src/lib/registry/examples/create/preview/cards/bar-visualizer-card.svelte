<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import BarVisualizer, { type AgentState } from "../../elevenlabs/bar-visualizer.svelte";

	let agentState: AgentState = $state("speaking");
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Audio Frequency Visualizer", "音频频谱可视化")}</Card.Title>
		<Card.Description>
			{previewCopy(
				"Real-time frequency band visualization with animated state transitions",
				"实时显示各频段，并以动画呈现状态变化"
			)}
		</Card.Description>
	</Card.Header>
	<Card.Content>
		<BarVisualizer
			{agentState}
			demo={true}
			barCount={20}
			minHeight={15}
			maxHeight={90}
			class="h-40 max-w-full"
		/>
	</Card.Content>
	<Card.Footer class="gap-2">
		<Button
			size="sm"
			variant={agentState === "connecting" ? "default" : "outline"}
			onclick={() => (agentState = "connecting")}
		>
			{previewCopy("Connecting", "连接中")}
		</Button>
		<Button
			size="sm"
			variant={agentState === "listening" ? "default" : "outline"}
			onclick={() => (agentState = "listening")}
		>
			{previewCopy("Listening", "聆听")}
		</Button>
		<Button
			size="sm"
			variant={agentState === "speaking" ? "default" : "outline"}
			onclick={() => (agentState = "speaking")}
		>
			{previewCopy("Speaking", "说话")}
		</Button>
	</Card.Footer>
</Card.Root>
