<script lang="ts">
	import { dictation, prompt, voiceScene } from "./voices.js";
	import { VoiceBeam } from "../../../registry/ui/voice-glow/index.js";
	import { VoiceRing } from "../../../registry/ui/voice-ring/index.js";
	import type { Settings } from "./fixtures.js";
	import "./voices.css";

	let { settings }: { settings: Settings } = $props();
	const scene = $derived(voiceScene(settings));
	let text = $state("");
	const onLevel = dictation((next) => (text = next));
</script>

{#snippet actions()}
	<span class="fv-action">
		<svg
			width="100%"
			height="100%"
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
		>
			<rect x="7" y="2" width="6" height="10" rx="3" />
			<path d="M4 9a6 6 0 0 0 12 0M10 15v3M7 18h6" />
		</svg>
	</span>
	<span class="fv-action fv-cross"></span>
{/snippet}

<div class="fv-demo" data-reduced={settings.reduced}>
	{#if settings.name === "voice-ring"}
		<div class="fv-rings">
			{#each scene.rings as { label, props } (label)}
				<div class="fv-ring">
					<VoiceRing {...props} />
					<span>{label}</span>
				</div>
			{/each}
		</div>
	{:else}
		<div class="fv-mobile">
			<VoiceBeam {...scene.phone} {onLevel}>
				<div class="fv-screen" role="img" aria-label="Simulated phone dictation">
					<p data-live={settings.reduced || !!text}>
						{#if settings.reduced}{prompt}{:else if text}
							{#each text.split(" ") as word, i (i)}{i ? " " : ""}<span>{word}</span>{/each}
						{:else}How can I help you?{/if}
					</p>
					<div class="fv-row" aria-hidden="true">
						<span class="fv-agent">Agent (auto)</span>
						{@render actions()}
					</div>
				</div>
			</VoiceBeam>
		</div>
		<div class="fv-chat">
			<VoiceBeam {...scene.chat}>
				<div class="fv-input">
					<input
						type="text"
						aria-label="Message"
						autocomplete="off"
						spellcheck={false}
						placeholder="Listening..."
					/>
					<div class="fv-row" aria-hidden="true">
						<span class="fv-action fv-plus"></span>
						<span class="fv-agent">Agent</span>
						{@render actions()}
					</div>
				</div>
			</VoiceBeam>
		</div>
	{/if}
</div>
