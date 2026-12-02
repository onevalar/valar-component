<script lang="ts">
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		runTheBuildScript: "Run the build script.",
		failedToRunTheCommand: "Failed to run the command.",
		showErrorDetails: "Show error details",
		commandFailedWithExitCode1: "Command failed with exit code 1",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-4 py-12">
	<Bubble.Root align="end">
		<Bubble.Content>{copy.runTheBuildScript}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="destructive">
		<Bubble.Content>{copy.failedToRunTheCommand}</Bubble.Content>
		<Bubble.Reactions>
			<Popover.Root>
				<Popover.Trigger>
					{#snippet child({ props })}
						<Button
							variant="ghost"
							size="icon-xs"
							aria-label={copy.showErrorDetails}
							class="aria-expanded:text-destructive"
							{...props}
						>
							<InfoIcon />
						</Button>
					{/snippet}
				</Popover.Trigger>
				<Popover.Content>
					<Popover.Header>
						<Popover.Title class="text-sm">{copy.commandFailedWithExitCode1}</Popover.Title>
						<Popover.Description class="text-sm">
							ENOENT: no such file or directory, open pnpm-lock.yaml
						</Popover.Description>
					</Popover.Header>
				</Popover.Content>
			</Popover.Root>
		</Bubble.Reactions>
	</Bubble.Root>
</div>
