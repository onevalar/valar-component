<script lang="ts">
	import CircleIcon from "@lucide/svelte/icons/circle";
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import LoaderCircleIcon from "@lucide/svelte/icons/loader-circle";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		ranPnpmInstall = "Ran pnpm install",
		failedToRunPnpmLint = "Failed to run pnpm lint",
		runningPnpmBuild = "Running pnpm build",
		runPnpmTest = "Run pnpm test",
	} = $props();
</script>

<Trace.Root class="max-w-sm">
	<Trace.Line>
		<Trace.Icon>
			<CircleCheckIcon />
		</Trace.Icon>
		<Trace.Title>{ranPnpmInstall}</Trace.Title>
	</Trace.Line>
	<Trace.Line status="error">
		<Trace.Icon>
			<CircleAlertIcon />
		</Trace.Icon>
		<Trace.Title>{failedToRunPnpmLint}</Trace.Title>
	</Trace.Line>
	<Trace.Line status="running">
		<Trace.Icon>
			<LoaderCircleIcon class="animate-spin" />
		</Trace.Icon>
		<Trace.Title>{runningPnpmBuild}</Trace.Title>
	</Trace.Line>
	<Trace.Line status="pending">
		<Trace.Icon>
			<CircleIcon />
		</Trace.Icon>
		<Trace.Title>{runPnpmTest}</Trace.Title>
	</Trace.Line>
</Trace.Root>
