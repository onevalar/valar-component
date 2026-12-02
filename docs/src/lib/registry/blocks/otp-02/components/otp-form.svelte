<script lang="ts">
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
			<div class="flex flex-col items-center gap-1 text-center">
				<h1 class="text-2xl font-bold">{chinese ? "输入验证码" : "Enter verification code"}</h1>
				<p class="text-sm text-balance text-muted-foreground">
					{chinese ? "我们已将六位验证码发送到你的邮箱。" : "We sent a 6-digit code to your email."}
				</p>
			</div>
			<Field.Field>
				<Field.Label for="otp" class="sr-only"
					>{chinese ? "验证码" : "Verification code"}</Field.Label
				>
				<InputOTP.Root maxlength={6} id="otp" required>
					{#snippet children({ cells })}
						<InputOTP.Group
							class="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border"
						>
							{#each cells.slice(0, 2) as cell (cell)}
								<InputOTP.Slot {cell} />
							{/each}
						</InputOTP.Group>
						<InputOTP.Separator />
						<InputOTP.Group
							class="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border"
						>
							{#each cells.slice(2, 4) as cell (cell)}
								<InputOTP.Slot {cell} />
							{/each}
						</InputOTP.Group>
						<InputOTP.Separator />
						<InputOTP.Group
							class="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border"
						>
							{#each cells.slice(4, 6) as cell (cell)}
								<InputOTP.Slot {cell} />
							{/each}
						</InputOTP.Group>
					{/snippet}
				</InputOTP.Root>
				<Field.Description class="text-center">
					{chinese
						? "输入发送到你邮箱的六位验证码。"
						: "Enter the 6-digit code sent to your email."}
				</Field.Description>
			</Field.Field>
			<Button type="submit">{chinese ? "验证" : "Verify"}</Button>
			<Field.Description class="text-center">
				{chinese ? "没收到验证码？" : "Didn't receive the code?"}
				<a href="#/">{chinese ? "重新发送" : "Resend"}</a>
			</Field.Description>
		</Field.Group>
	</form>
</div>
