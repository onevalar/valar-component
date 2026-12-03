<script lang="ts">
	import type { Snippet } from "svelte";
	import {
		provideSuppressInlineTuner,
		provideTunerHost,
		type TunerHost,
	} from "./tuner-host.svelte.js";

	let {
		host = null,
		suppressInlineTuner = false,
		children,
	}: {
		host?: TunerHost | null;
		suppressInlineTuner?: boolean;
		children: Snippet;
	} = $props();
	provideTunerHost(() => host);
	provideSuppressInlineTuner(() => suppressInlineTuner);
</script>

{@render children()}
