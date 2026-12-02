<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		offlineUser: "Offline user",
		userOffline: "User Offline",
		thisUserIsCurrentlyOfflineYou:
			"This user is currently offline. You can leave a message to notify them or try again later.",
		leaveMessage: "Leave Message",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media variant="default">
			<Avatar.Root class="size-12">
				<Avatar.Image src="/favicon.svg" alt={copy.offlineUser} class="grayscale" />
				<Avatar.Fallback>LR</Avatar.Fallback>
			</Avatar.Root>
		</Empty.Media>
		<Empty.Title>{copy.userOffline}</Empty.Title>
		<Empty.Description>
			{copy.thisUserIsCurrentlyOfflineYou}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button size="sm">{copy.leaveMessage}</Button>
	</Empty.Content>
</Empty.Root>
