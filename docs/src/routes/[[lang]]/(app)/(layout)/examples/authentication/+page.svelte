<script lang="ts">
	import Metadata from "$lib/components/metadata.svelte";
	import { getLocale, t, localizeHref } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import UserAuthForm from "./(components)/user-auth-form.svelte";
	import MobilePreview from "../mobile-preview.svelte";
	import { copy } from "../copy.js";

	const title = $derived(t("examples.authentication"));
	const description = $derived(
		copy("Authentication forms build using the components.", "使用组件构建的身份验证表单。")
	);
</script>

<Metadata
	{title}
	{description}
	ogImage={{
		url: `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
	}}
/>

<MobilePreview example="authentication" />

<div
	class="relative container hidden h-[800px] flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0"
>
	<Button
		href={localizeHref("/examples/authentication", getLocale())}
		variant="ghost"
		class="absolute end-4 top-4 md:end-8 md:top-8"
	>
		{copy("Login", "登录")}
	</Button>
	<div class="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-e">
		<div class="absolute inset-0 bg-zinc-900"></div>
		<div class="relative z-20 flex items-center text-lg font-medium">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="me-2 h-6 w-6"
			>
				<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
			</svg>
			Acme Inc
		</div>
		<div class="relative z-20 mt-auto">
			<blockquote class="space-y-2">
				<p class="text-lg">
					{copy(
						"“This library has saved me countless hours of work and helped me deliver stunning designs to my clients faster than ever before.”",
						"“这个组件库为我节省了大量时间，让我能更快地为客户交付出色的设计。”"
					)}
				</p>
				<footer class="text-sm">Sofia Davis</footer>
			</blockquote>
		</div>
	</div>
	<div class="lg:p-8">
		<div class="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
			<div class="flex flex-col space-y-2 text-center">
				<h1 class="text-2xl font-semibold tracking-tight">
					{copy("Create an account", "创建账户")}
				</h1>
				<p class="text-sm text-muted-foreground">
					{copy("Enter your email below to create your account", "输入邮箱以创建账户")}
				</p>
			</div>
			<UserAuthForm />
			<p class="px-8 text-center text-sm text-muted-foreground">
				{copy("By clicking continue, you agree to our", "点击继续即表示你同意我们的")}
				<a
					href={localizeHref("/terms", getLocale())}
					class="underline underline-offset-4 hover:text-primary"
				>
					{copy("Terms of Service", "服务条款")}
				</a>
				{copy("and", "和")}
				<a
					href={localizeHref("/privacy", getLocale())}
					class="underline underline-offset-4 hover:text-primary"
				>
					{copy("Privacy Policy", "隐私政策")}
				</a>{copy(".", "。")}
			</p>
		</div>
	</div>
</div>
