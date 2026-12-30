<script lang="ts">
	import { onMount } from "svelte";
	import { z } from "zod";
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { previewReceiver } from "$lib/features/workbench/frame-receiver.js";
	import {
		composerPreviewSchema,
		composerStyle,
	} from "$lib/features/workbench/issue-composer-tuning.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { IssueComposer } from "$lib/registry/ui/issue-composer/index.js";
	import { UserConfig, UserConfigContext, parseUserConfigValue } from "$lib/user-config.svelte.js";

	UserConfigContext.set(new UserConfig(parseUserConfigValue({})));
	const type = "valar-issue-composer-preview";
	let applied = $state.raw<z.infer<typeof composerPreviewSchema>>();
	let open = $state(true);
	// The asynchronously mounted preview must not take focus from the parameter panel.
	let userOpened = $state(false);
	let created = $state("");
	let button = $state<HTMLElement | null>(null);

	// Escape belongs to a menu or the issue dialog while either is open.
	onMount(
		previewReceiver(
			type,
			composerPreviewSchema,
			(next) => (applied = next),
			() => !open
		)
	);
</script>

<svelte:head>
	<title>{wb("新建问题预览", "Issue composer preview")} · Valar</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if applied}
	<main
		class="grid min-h-dvh place-content-center justify-items-center gap-3 bg-background p-4 text-foreground"
		style={composerStyle(applied.overrides)}
	>
		{#if !open && created}
			<p role="status" class="max-w-full text-center text-sm [overflow-wrap:anywhere]">
				{wb("已在预览中创建 ", "Created in preview ")}{created}
			</p>
		{/if}
		<Button
			bind:ref={button}
			class={open ? "invisible" : undefined}
			onclick={() => {
				userOpened = true;
				open = true;
			}}>{wb("新建问题", "New issue")}</Button
		>
		<IssueComposer
			bind:open
			autoFocusTitle={userOpened}
			chinese={workbenchChinese()}
			returnFocus={() => button}
			onCreate={(draft) => (created = draft.title)}
		/>
	</main>
{/if}
