<script lang="ts">
	import RefreshCcwIcon from "@lucide/svelte/icons/refresh-ccw";
	import BellIcon from "@tabler/icons-svelte/icons/bell";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		noNotifications: "No Notifications",
		youReAllCaughtUpNew: "You're all caught up. New notifications will appear here.",
		refresh: "Refresh",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Empty.Root class="h-full bg-muted/30">
	<Empty.Header>
		<Empty.Media variant="icon">
			<BellIcon />
		</Empty.Media>
		<Empty.Title>{copy.noNotifications}</Empty.Title>
		<Empty.Description class="max-w-xs text-pretty">
			{copy.youReAllCaughtUpNew}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button variant="outline">
			<RefreshCcwIcon data-icon="inline-start" />
			{copy.refresh}
		</Button>
	</Empty.Content>
</Empty.Root>
