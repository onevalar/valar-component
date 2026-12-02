<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	const defaultCopy = {
		loginToYourAccount: "Login to your account",
		enterYourEmailBelowToLogin: "Enter your email below to login to your account",
		signUp: "Sign Up",
		email: "Email",
		password: "Password",
		forgotYourPassword: "Forgot your password?",
		login: "Login",
		loginWithGoogle: "Login with Google",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title>{copy.loginToYourAccount}</Card.Title>
		<Card.Description>{copy.enterYourEmailBelowToLogin}</Card.Description>
		<Card.Action>
			<Button variant="link" size="sm">{copy.signUp}</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<form>
			<div class="flex flex-col gap-6">
				<div class="grid gap-2">
					<Label for="email">{copy.email}</Label>
					<Input id="email" type="email" placeholder="m@example.com" required />
				</div>
				<div class="grid gap-2">
					<div class="flex items-center">
						<Label for="password">{copy.password}</Label>
						<a href="##" class="ml-auto inline-block text-sm underline-offset-4 hover:underline">
							{copy.forgotYourPassword}
						</a>
					</div>
					<Input id="password" type="password" required />
				</div>
			</div>
		</form>
	</Card.Content>
	<Card.Footer class="flex-col gap-2">
		<Button type="submit" class="w-full">{copy.login}</Button>
		<Button variant="outline" class="w-full">{copy.loginWithGoogle}</Button>
	</Card.Footer>
</Card.Root>
