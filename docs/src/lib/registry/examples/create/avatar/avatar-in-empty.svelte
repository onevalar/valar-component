<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Empty">
	<Empty.Root class="w-full flex-none border">
		<Empty.Header>
			<Empty.Media>
				<Avatar.Group>
					<Avatar.Root size="lg">
						<Avatar.Image src="/favicon.svg" alt="Valar" class="grayscale" />
						<Avatar.Fallback>CN</Avatar.Fallback>
					</Avatar.Root>
					<Avatar.Root size="lg">
						<Avatar.Image
							src="https://github.com/maxleiter.png"
							alt="@maxleiter"
							class="grayscale"
						/>
						<Avatar.Fallback>LR</Avatar.Fallback>
					</Avatar.Root>
					<Avatar.Root size="lg">
						<Avatar.Image
							src="https://github.com/evilrabbit.png"
							alt="@evilrabbit"
							class="grayscale"
						/>
						<Avatar.Fallback>ER</Avatar.Fallback>
					</Avatar.Root>
					<Avatar.GroupCount>
						<IconPlaceholder
							lucide="PlusIcon"
							tabler="IconPlus"
							hugeicons="PlusSignIcon"
							phosphor="PlusIcon"
							remixicon="RiAddLine"
						/>
					</Avatar.GroupCount>
				</Avatar.Group>
			</Empty.Media>
			<Empty.Title>{previewCopy("No Team Members", "尚无团队成员")}</Empty.Title>
			<Empty.Description
				>{previewCopy(
					"Invite your team to collaborate on this project.",
					"邀请团队成员协作完成此项目。"
				)}</Empty.Description
			>
		</Empty.Header>
		<Empty.Content>
			<Button>
				<IconPlaceholder
					lucide="PlusIcon"
					tabler="IconPlus"
					hugeicons="PlusSignIcon"
					phosphor="PlusIcon"
					remixicon="RiAddLine"
				/>
				{previewCopy("Invite Members", "邀请成员")}
			</Button>
		</Empty.Content>
	</Empty.Root>
</Example>
