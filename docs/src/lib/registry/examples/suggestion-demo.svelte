<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		askTheAgentToChange = "Ask the agent to change your code...",
		attachFiles = "Attach files",
		sendLabel = "Send",
		addADarkModeToggle = "Add a dark mode toggle",
		fixTheFailingBuild = "Fix the failing build",
		writeTestsForTheForm = "Write tests for the form",
		upgradeToNextJs16 = "Upgrade to Next.js 16",
		addALoadingState = "Add a loading state",
		findUnusedDependencies = "Find unused dependencies",
		addedAModetoggleToThe = "Added a ModeToggle to the site header. It calls setTheme from next-themes.",
		theBuildFailedOnA = "The build failed on a missing import in app/page.tsx. I added it and the build passes.",
		addedFourTestsInSignup = "Added four tests in signup-form.test.tsx. They cover the empty, invalid and valid states.",
		ranTheCodemodAndBumped = "Ran the codemod and bumped next to 16. Two routes needed async params, so I updated them.",
		addedALoadingTsxTo = "Added a loading.tsx to the dashboard route. It shows skeletons while the data loads.",
		threePackagesAreNotImported = "Three packages are not imported anywhere: lodash, moment and classnames. Should I remove them?",
		thisDemoOnlyKnowsThe = "This demo only knows the suggestions. Pick one.",
	} = $props();

	const suggestions = $derived([
		addADarkModeToggle,
		fixTheFailingBuild,
		writeTestsForTheForm,
		upgradeToNextJs16,
		addALoadingState,
		findUnusedDependencies,
	]);

	const replies: Record<string, string> = $derived({
		[addADarkModeToggle]: addedAModetoggleToThe,
		[fixTheFailingBuild]: theBuildFailedOnA,
		[writeTestsForTheForm]: addedFourTestsInSignup,
		[upgradeToNextJs16]: ranTheCodemodAndBumped,
		[addALoadingState]: addedALoadingTsxTo,
		[findUnusedDependencies]: threePackagesAreNotImported,
	});

	let text = $state("");
	let turn = $state<{ prompt: string; reply: string } | null>(null);
	let form = $state<HTMLFormElement | null>(null);
	const canSend = $derived(text.trim().length > 0);

	function send(prompt: string) {
		turn = {
			prompt,
			reply: replies[prompt] ?? thisDemoOnlyKnowsThe,
		};
		text = "";
	}

	function onSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!canSend) {
			return;
		}

		send(text.trim());
	}
</script>

<div class="mx-auto flex w-full max-w-lg flex-col gap-6 py-6 text-sm">
	{#if turn}
		<div class="flex flex-col gap-4">
			<Message.Root align="end">
				<Message.Content>
					<Bubble.Root align="end" variant="muted">
						<Bubble.Content>{turn.prompt}</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
			<Message.Root>
				<Message.Content>
					<p>{turn.reply}</p>
				</Message.Content>
			</Message.Root>
		</div>
	{/if}
	<div class="flex flex-col gap-2.5">
		<div class="flex scroll-fade-x scrollbar-none gap-1.5 overflow-x-auto overscroll-x-contain">
			{#each suggestions as suggestion, index (index)}
				<Button
					variant="outline"
					size="sm"
					shape="pill"
					class="h-7 shrink-0 px-3 text-xs font-medium"
					onclick={() => send(suggestion)}
				>
					{suggestion}
				</Button>
			{/each}
		</div>
		<form bind:this={form} onsubmit={onSubmit}>
			<InputGroup.Root appearance="composer">
				<InputGroup.Textarea
					bind:value={text}
					placeholder={askTheAgentToChange}
					rows={2}
					onkeydown={(event) => {
						if (event.key === "Enter" && !event.shiftKey) {
							event.preventDefault();
							form?.requestSubmit();
						}
					}}
				/>
				<InputGroup.Addon align="block-end">
					<div class="ml-auto flex items-center gap-2">
						<InputGroup.Button
							size="icon-xs"
							shape="pill"
							variant="ghost"
							class="size-6 rounded-full p-0 text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3.5"
							aria-label={attachFiles}
						>
							<PlusIcon />
						</InputGroup.Button>
						<InputGroup.Button
							type="submit"
							size="icon-xs"
							shape="pill"
							variant="default"
							class="size-6 rounded-full bg-primary p-0 text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 [&_svg]:size-3.5"
							disabled={!canSend}
							aria-label={sendLabel}
						>
							<ArrowUpIcon />
						</InputGroup.Button>
					</div>
				</InputGroup.Addon>
			</InputGroup.Root>
		</form>
	</div>
</div>
