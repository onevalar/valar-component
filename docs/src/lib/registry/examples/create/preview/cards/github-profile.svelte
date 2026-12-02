<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
</script>

<Card.Root class="mx-auto w-full max-w-md">
	<Card.Header>
		<Card.Title>{previewCopy("Profile", "个人资料")}</Card.Title>
		<Card.Description
			>{previewCopy("Manage your profile information.", "管理你的个人资料。")}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<form id="profile">
			<Field.Group>
				<Field.Field>
					<Field.Label for="name">{previewCopy("Name", "姓名")}</Field.Label>
					<Input id="name" placeholder="Valar" />
					<Field.Description>
						{previewCopy(
							"Your name may appear around GitHub where you contribute or are mentioned. You can remove it at any time.",
							"你的姓名可能出现在 GitHub 上你参与贡献或被提及的位置。可随时移除。"
						)}
					</Field.Description>
				</Field.Field>
				<Field.Field>
					<Field.Label for="email">{previewCopy("Public Email", "公开邮箱")}</Field.Label>
					<NativeSelect.Root id="email">
						<NativeSelect.Option value="hello@example.com">hello@example.com</NativeSelect.Option>
						<NativeSelect.Option value="m@gmail.com">m@gmail.com</NativeSelect.Option>
					</NativeSelect.Root>
					<Field.Description>
						{previewCopy(
							"You can manage verified email addresses in your",
							"你可以在此管理已验证的邮箱："
						)}
						<a href="https://github.com/settings/emails" class="underline"
							>{previewCopy("email settings", "邮箱设置")}</a
						>.
					</Field.Description>
				</Field.Field>
				<Field.Field>
					<Field.Label for="bio">{previewCopy("Bio", "个人简介")}</Field.Label>
					<Textarea
						id="bio"
						placeholder={previewCopy("Tell us a little bit about yourself", "简单介绍一下自己")}
					/>
					<Field.Description>
						{previewCopy("You can", "你可以")} <span>{previewCopy("@mention", "使用 @ 提及")}</span>
						{previewCopy(
							"other users and organizations to link to them.",
							"其他用户和组织，并链接到他们的主页。"
						)}
					</Field.Description>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
	<Card.Footer>
		<Button form="profile">{previewCopy("Save Profile", "保存资料")}</Button>
	</Card.Footer>
</Card.Root>
