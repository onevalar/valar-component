<script lang="ts">
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		chinese = false,
		class: className,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & { chinese?: boolean } = $props();
</script>

<div class={cn("flex flex-col gap-6", className)} {...restProps}>
	<form>
		<Field.Group>
			<div class="flex flex-col items-center gap-2 text-center">
				<a href="#/" class="flex flex-col items-center gap-2 font-medium">
					<div class="flex size-8 items-center justify-center rounded-md">
						<GalleryVerticalEndIcon class="size-6" />
					</div>
					<span class="sr-only">Acme Inc.</span>
				</a>
				<h1 class="text-xl font-bold">{chinese ? "输入验证码" : "Enter verification code"}</h1>
				<Field.Description
					>{chinese
						? "六位验证码已发送至邮箱"
						: "We sent a 6-digit code to your email address"}</Field.Description
				>
			</div>
			<Field.Field>
				<Field.Label for="otp" class="sr-only"
					>{chinese ? "验证码" : "Verification code"}</Field.Label
				>
				<InputOTP.Root maxlength={6} id="otp" required class="gap-4">
					{#snippet children({ cells })}
						<InputOTP.Group
							class="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl"
						>
							{#each cells.slice(0, 3) as cell (cell)}
								<InputOTP.Slot {cell} />
							{/each}
						</InputOTP.Group>
						<InputOTP.Separator />
						<InputOTP.Group
							class="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl"
						>
							{#each cells.slice(3, 6) as cell (cell)}
								<InputOTP.Slot {cell} />
							{/each}
						</InputOTP.Group>
					{/snippet}
				</InputOTP.Root>
				<Field.Description class="text-center">
					{chinese ? "没收到验证码？" : "Didn't receive the code?"}
					<a href="#/">{chinese ? "重新发送" : "Resend"}</a>
				</Field.Description>
			</Field.Field>
			<Field.Field>
				<Button type="submit">{chinese ? "验证" : "Verify"}</Button>
			</Field.Field>
		</Field.Group>
	</form>
	<Field.Description class="px-6 text-center">
		{chinese ? "点击继续即表示你同意我们的" : "By clicking continue, you agree to our"}
		<a href="#/">{chinese ? "服务条款" : "Terms of Service"}</a>
		{chinese ? "和" : "and"} <a href="#/">{chinese ? "隐私政策" : "Privacy Policy"}</a>.
	</Field.Description>
</div>
