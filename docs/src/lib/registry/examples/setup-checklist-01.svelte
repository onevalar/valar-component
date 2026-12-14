<script lang="ts">
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	let { chinese = false }: { chinese?: boolean } = $props();
	let done = $state([true, false, false]);
	const tasks = $derived(
		chinese
			? ["创建工作区", "邀请同事", "发布首个项目"]
			: ["Create workspace", "Invite teammates", "Publish first project"]
	);
	const count = $derived(done.filter(Boolean).length);
</script>

<section
	class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
>
	<div class="flex justify-between gap-2">
		<strong>{chinese ? "工作区设置" : "Workspace setup"}</strong><output
			>{count} / {tasks.length}</output
		>
	</div>
	<Progress
		aria-label={chinese ? "工作区设置" : "Workspace setup"}
		value={count}
		max={tasks.length}
	/>{#each tasks as task, i (task)}<label class="flex items-center gap-2"
			><Checkbox bind:checked={done[i]} /><span
				class={done[i] ? "text-muted-foreground line-through" : ""}>{task}</span
			></label
		>{/each}
</section>
