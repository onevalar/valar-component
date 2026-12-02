<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { ComponentProps } from "svelte";

	let { chinese = false, ...restProps }: ComponentProps<typeof Card.Root> & { chinese?: boolean } =
		$props();
</script>

<Card.Root {...restProps}>
	<Card.Header class="text-center">
		<Card.Title class="text-xl">{chinese ? "输入验证码" : "Enter verification code"}</Card.Title>
		<Card.Description
			>{chinese
				? "我们已将六位验证码发送到你的邮箱。"
				: "We sent a 6-digit code to your email."}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<form>
			<Field.Group>
				<Field.Field>
					<Field.Label for="otp" class="sr-only"
						>{chinese ? "验证码" : "Verification code"}</Field.Label
					>
					<InputOTP.Root maxlength={6} id="otp" required>
						{#snippet children({ cells })}
							<InputOTP.Group
								class="gap-2.5 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border"
							>
								{#each cells as cell (cell)}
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
	</Card.Content>
</Card.Root>
