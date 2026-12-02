<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import type { ComponentProps } from "svelte";

	let { chinese = false, ...restProps }: ComponentProps<typeof Card.Root> & { chinese?: boolean } =
		$props();
</script>

<Card.Root {...restProps}>
	<Card.Header>
		<Card.Title>{chinese ? "创建账户" : "Create an account"}</Card.Title>
		<Card.Description
			>{chinese
				? "填写以下信息以创建账户"
				: "Enter your information below to create your account"}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<form>
			<Field.Group>
				<Field.Field>
					<Field.Label for="name">{chinese ? "姓名" : "Full Name"}</Field.Label>
					<Input id="name" type="text" placeholder="John Doe" required />
				</Field.Field>
				<Field.Field>
					<Field.Label for="email">{chinese ? "邮箱" : "Email"}</Field.Label>
					<Input id="email" type="email" placeholder="m@example.com" required />
					<Field.Description>
						{chinese
							? "我们将通过此邮箱与你联系，不会向他人透露你的邮箱。"
							: "We'll use this to contact you. We will not share your email with anyone else."}
					</Field.Description>
				</Field.Field>
				<Field.Field>
					<Field.Label for="password">{chinese ? "密码" : "Password"}</Field.Label>
					<Input id="password" type="password" required />
					<Field.Description
						>{chinese
							? "至少需要 8 个字符。"
							: "Must be at least 8 characters long."}</Field.Description
					>
				</Field.Field>
				<Field.Field>
					<Field.Label for="confirm-password"
						>{chinese ? "确认密码" : "Confirm Password"}</Field.Label
					>
					<Input id="confirm-password" type="password" required />
					<Field.Description
						>{chinese ? "请再次输入密码。" : "Please confirm your password."}</Field.Description
					>
				</Field.Field>
				<Field.Group>
					<Field.Field>
						<Button type="submit">{chinese ? "创建账户" : "Create Account"}</Button>
						<Button variant="outline" type="button"
							>{chinese ? "使用 Google 注册" : "Sign up with Google"}</Button
						>
						<Field.Description class="px-6 text-center">
							{chinese ? "已有账户？" : "Already have an account?"}
							<a href="#/">{chinese ? "登录" : "Sign in"}</a>
						</Field.Description>
					</Field.Field>
				</Field.Group>
			</Field.Group>
		</form>
	</Card.Content>
</Card.Root>
