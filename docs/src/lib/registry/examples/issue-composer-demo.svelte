<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { IssueComposer } from "$lib/registry/ui/issue-composer/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	let open = $state(false);
	let trigger = $state<HTMLElement | null>(null);
	let created = $state("");
</script>

<div class="grid max-w-full justify-items-center gap-3">
	<Button bind:ref={trigger} onclick={() => (open = true)}
		>{chinese ? "新建问题" : "New issue"}</Button
	>
	{#if created}
		<p class="text-center text-sm [overflow-wrap:anywhere]" role="status">
			{chinese ? "已在预览中创建 " : "Created in preview "}{created}
		</p>
	{/if}
	<IssueComposer
		bind:open
		{chinese}
		returnFocus={() => trigger}
		onCreate={(draft) => (created = draft.title)}
	/>
</div>
