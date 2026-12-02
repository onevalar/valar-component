<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Content>
		<Empty.Root class="h-56 border">
			<Empty.Header>
				<Empty.Media>
					<Avatar.Group class="grayscale">
						<Avatar.Root size="lg">
							<Avatar.Image src="/favicon.svg" alt="Valar" />
							<Avatar.Fallback>CN</Avatar.Fallback>
						</Avatar.Root>
						<Avatar.Root size="lg">
							<Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
							<Avatar.Fallback>LR</Avatar.Fallback>
						</Avatar.Root>
						<Avatar.Root size="lg">
							<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
							<Avatar.Fallback>ER</Avatar.Fallback>
						</Avatar.Root>
					</Avatar.Group>
				</Empty.Media>
				<Empty.Title>{previewCopy("No Team Members", "暂无团队成员")}</Empty.Title>
				<Empty.Description
					>{previewCopy(
						"Invite your team to collaborate on this project.",
						"邀请团队成员共同参与此项目。"
					)}</Empty.Description
				>
			</Empty.Header>
			<Empty.Content>
				<Button size="sm">{previewCopy("Invite Members", "邀请成员")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
