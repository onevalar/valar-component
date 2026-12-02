<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="flex items-center gap-4 [--radius:1.2rem]">
	<Badge>
		<Spinner />
		{chinese ? "同步中" : "Syncing"}
	</Badge>
	<Badge variant="secondary">
		<Spinner />
		{chinese ? "更新中" : "Updating"}
	</Badge>
	<Badge variant="outline">
		<Spinner />
		{chinese ? "处理中" : "Processing"}
	</Badge>
</div>
