<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Login">
	<Card.Root class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title>{previewCopy("Login to your account", "登录账户")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"Enter your email below to login to your account",
					"输入邮箱以登录你的账户"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<form>
				<Field.Group>
					<Field.Field>
						<Field.Label for="email">{previewCopy("Email", "电子邮件")}</Field.Label>
						<Input.Root id="email" type="email" placeholder="m@example.com" required />
					</Field.Field>
					<Field.Field>
						<div class="flex items-center">
							<Field.Label for="password">{previewCopy("Password", "密码")}</Field.Label>
							<a href="#/" class="ml-auto inline-block underline-offset-4 hover:underline">
								{previewCopy("Forgot your password?", "忘记密码？")}
							</a>
						</div>
						<Input.Root id="password" type="password" required />
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
		<Card.Footer class="flex-col gap-2">
			<Button.Root type="submit" class="w-full">{previewCopy("Login", "登录")}</Button.Root>
			<Button.Root variant="outline" class="w-full"
				>{previewCopy("Login with Google", "使用 Google 登录")}</Button.Root
			>
			<div class="mt-4 text-center style-valar:mt-2">
				{previewCopy("Don't have an account?", "还没有账号？")}
				<a href="#/" class="underline underline-offset-4"> {previewCopy("Sign up", "注册")} </a>
			</div>
		</Card.Footer>
	</Card.Root>
</Example>
