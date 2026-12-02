<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Form">
	<Card.Root class="mx-auto max-w-md">
		<Card.Header>
			<Card.Title>{previewCopy("Verify your login", "验证登录")}</Card.Title>
			<Card.Description>
				{previewCopy(
					"Enter the verification code we sent to your email address:",
					"输入发送至此邮箱的验证码："
				)}
				<span class="font-medium">m@example.com</span>.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<form>
				<Field.Field>
					<div class="flex items-center justify-between">
						<Field.Label for="otp-verification"
							>{previewCopy("Verification code", "验证码")}</Field.Label
						>
						<Button.Root variant="outline" size="xs">
							<IconPlaceholder
								lucide="RefreshCwIcon"
								hugeicons="RefreshIcon"
								tabler="IconRefresh"
								phosphor="ArrowClockwiseIcon"
								remixicon="RiRefreshLine"
								data-icon="inline-start"
							/>
							{previewCopy("Resend Code", "重新发送验证码")}
						</Button.Root>
					</div>
					<InputOTP.Root maxlength={6} id="otp-verification" required>
						{#snippet children({ cells })}
							<InputOTP.Group
								class="*:data-[slot=input-otp-slot]:text-xl style-valar:*:data-[slot=input-otp-slot]:h-12 style-valar:*:data-[slot=input-otp-slot]:w-11"
							>
								{#each cells.slice(0, 3) as cell (cell)}
									<InputOTP.Slot {cell} />
								{/each}
							</InputOTP.Group>
							<InputOTP.Separator />
							<InputOTP.Group
								class="*:data-[slot=input-otp-slot]:text-xl style-valar:*:data-[slot=input-otp-slot]:h-12 style-valar:*:data-[slot=input-otp-slot]:w-11"
							>
								{#each cells.slice(3, 6) as cell (cell)}
									<InputOTP.Slot {cell} />
								{/each}
							</InputOTP.Group>
						{/snippet}
					</InputOTP.Root>
					<Field.Description>
						<a href="#/"
							>{previewCopy(
								"I no longer have access to this email address.",
								"我已无法访问此邮箱。"
							)}</a
						>
					</Field.Description>
				</Field.Field>
			</form>
		</Card.Content>
		<Card.Footer class="flex-col gap-2">
			<Button.Root type="submit" class="w-full">{previewCopy("Verify", "验证")}</Button.Root>
			<div class="text-sm text-muted-foreground">
				{previewCopy("Having trouble signing in?", "登录遇到问题？")}
				<a href="#/" class="underline underline-offset-4 transition-colors hover:text-primary">
					{previewCopy("Contact support", "联系支持")}
				</a>
			</div>
		</Card.Footer>
	</Card.Root>
</Example>
