<script lang="ts">
	import DataTable from "./components/data-table.svelte";
	import UserNav from "./components/user-nav.svelte";
	import { data } from "./data/tasks.js";
	import MobilePreview from "../mobile-preview.svelte";
	import { copy } from "../copy.js";

	const tasks = $derived(
		data.map(({ titleZh, ...task }) => ({ ...task, title: copy(task.title, titleZh) }))
	);
</script>

<MobilePreview example="tasks" />
<div class="hidden h-full flex-1 flex-col gap-8 p-8 md:flex">
	<div class="flex items-center justify-between gap-2">
		<div class="flex flex-col gap-1">
			<h2 class="text-2xl font-semibold tracking-tight">{copy("Welcome back!", "欢迎回来！")}</h2>
			<p class="text-muted-foreground">
				{copy("Here's a list of your tasks for this month.", "以下是你本月的任务清单。")}
			</p>
		</div>
		<div class="flex items-center gap-2">
			<UserNav />
		</div>
	</div>
	<DataTable data={tasks} />
</div>
