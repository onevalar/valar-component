<script lang="ts">
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media>
			<div class="flex -space-x-2 *:size-12 *:ring-2 *:ring-background *:grayscale">
				<Avatar.Root>
					<Avatar.Image src="/favicon.svg" alt="Valar" />
					<Avatar.Fallback>CN</Avatar.Fallback>
				</Avatar.Root>
				<Avatar.Root>
					<Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
					<Avatar.Fallback>LR</Avatar.Fallback>
				</Avatar.Root>
				<Avatar.Root>
					<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
					<Avatar.Fallback>ER</Avatar.Fallback>
				</Avatar.Root>
			</div>
		</Empty.Media>
		<Empty.Title>{chinese ? "暂无团队成员" : "No Team Members"}</Empty.Title>
		<Empty.Description
			>{chinese
				? "邀请团队成员协作处理此项目。"
				: "Invite your team to collaborate on this project."}</Empty.Description
		>
	</Empty.Header>
	<Empty.Content>
		<Button size="sm">
			<PlusIcon />
			{chinese ? "邀请成员" : "Invite Members"}
		</Button>
	</Empty.Content>
</Empty.Root>
