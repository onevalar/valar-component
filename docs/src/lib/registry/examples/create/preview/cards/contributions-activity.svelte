<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Contributions & Activity", "贡献与动态")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Manage your contributions and activity visibility.",
				"管理贡献和动态的可见性。"
			)}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<form id="contributions-activity">
			<Field.Group>
				<Field.Set>
					<Field.Legend class="sr-only"
						>{previewCopy("Contributions & activity", "贡献与动态")}</Field.Legend
					>
					<Field.Group>
						<Field.Field orientation="horizontal">
							<Checkbox id="activity-private-profile" />
							<Field.Content>
								<Field.Label for="activity-private-profile">
									{previewCopy(
										"Make profile private and hide activity",
										"将个人资料设为私密并隐藏动态"
									)}
								</Field.Label>
								<Field.Description>
									{previewCopy(
										"Enabling this will hide your contributions and activity from your GitHub profile and from social features like followers, stars, feeds, leaderboards and releases.",
										"启用后，你的贡献和动态将不再显示在 GitHub 个人资料及关注者、星标、动态流、排行榜和发行记录等社交功能中。"
									)}
								</Field.Description>
							</Field.Content>
						</Field.Field>
					</Field.Group>
				</Field.Set>
			</Field.Group>
		</form>
	</Card.Content>
	<Card.Footer>
		<Button form="contributions-activity">{previewCopy("Save Changes", "保存更改")}</Button>
	</Card.Footer>
</Card.Root>
