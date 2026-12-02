<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { cn } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		chinese = false,
		class: className,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & { chinese?: boolean } = $props();
</script>

<div class={cn("flex flex-col gap-6", className)} {...restProps}>
	<Card.Root>
		<Card.Header class="text-center">
			<Card.Title class="text-xl">{chinese ? "创建账户" : "Create your account"}</Card.Title>
			<Card.Description
				>{chinese
					? "输入邮箱以创建账户"
					: "Enter your email below to create your account"}</Card.Description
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
					</Field.Field>
					<Field.Field>
						<Field.Field class="grid grid-cols-2 gap-4">
							<Field.Field>
								<Field.Label for="password">{chinese ? "密码" : "Password"}</Field.Label>
								<Input id="password" type="password" required />
							</Field.Field>
							<Field.Field>
								<Field.Label for="confirm-password"
									>{chinese ? "确认密码" : "Confirm Password"}</Field.Label
								>
								<Input id="confirm-password" type="password" required />
							</Field.Field>
						</Field.Field>
						<Field.Description
							>{chinese
								? "至少需要 8 个字符。"
								: "Must be at least 8 characters long."}</Field.Description
						>
					</Field.Field>
					<Field.Field>
						<Button type="submit">{chinese ? "创建账户" : "Create Account"}</Button>
						<Field.Description class="text-center">
							{chinese ? "已有账户？" : "Already have an account?"}
							<a href="#/">{chinese ? "登录" : "Sign in"}</a>
						</Field.Description>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>
	<Field.Description class="px-6 text-center">
		{chinese ? "点击继续即表示你同意我们的" : "By clicking continue, you agree to our"}
		<a href="#/">{chinese ? "服务条款" : "Terms of Service"}</a>
		{chinese ? "和" : "and"} <a href="#/">{chinese ? "隐私政策" : "Privacy Policy"}</a>.
	</Field.Description>
</div>
