<script lang="ts">
	import VoiceOrb from "./VoiceOrb.svelte";
	import type { VoiceRingProps } from "./types.js";
	let { type = "ring", ...props }: VoiceRingProps = $props();
</script>

<VoiceOrb {...props} type={type === "mono" ? "aura-mono" : "aura"} />
