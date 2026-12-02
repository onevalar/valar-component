<script lang="ts">
	import { REGEXP_ONLY_DIGITS } from "bits-ui";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("");
	let pinValue = $state("");
</script>

<Example title="OTP Input Fields">
	<Field.Group>
		<Field.Field>
			<Field.Label for="otp-basic">{previewCopy("Verification Code", "验证码")}</Field.Label>
			<InputOTP.Root id="otp-basic" maxlength={6}>
				{#snippet children({ cells })}
					<InputOTP.Group>
						{#each cells as cell (cell)}
							<InputOTP.Slot {cell} />
						{/each}
					</InputOTP.Group>
				{/snippet}
			</InputOTP.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="otp-with-desc">{previewCopy("Enter OTP", "输入一次性验证码")}</Field.Label>
			<InputOTP.Root id="otp-with-desc" maxlength={6} bind:value>
				{#snippet children({ cells })}
					<InputOTP.Group>
						{#each cells as cell (cell)}
							<InputOTP.Slot {cell} />
						{/each}
					</InputOTP.Group>
				{/snippet}
			</InputOTP.Root>
			<Field.Description
				>{previewCopy(
					"Enter the 6-digit code sent to your email.",
					"输入发送到你邮箱的 6 位验证码。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="otp-separator"
				>{previewCopy("Two-Factor Authentication", "双重认证")}</Field.Label
			>
			<InputOTP.Root id="otp-separator" maxlength={6}>
				{#snippet children({ cells })}
					<InputOTP.Group>
						{#each cells.slice(0, 3) as cell (cell)}
							<InputOTP.Slot {cell} />
						{/each}
					</InputOTP.Group>
					<InputOTP.Separator />
					<InputOTP.Group>
						{#each cells.slice(3, 6) as cell (cell)}
							<InputOTP.Slot {cell} />
						{/each}
					</InputOTP.Group>
				{/snippet}
			</InputOTP.Root>
			<Field.Description
				>{previewCopy(
					"Enter the code from your authenticator app.",
					"输入身份验证器提供的验证码。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="otp-pin">{previewCopy("PIN Code", "PIN 码")}</Field.Label>
			<InputOTP.Root id="otp-pin" maxlength={4} pattern={REGEXP_ONLY_DIGITS} bind:value={pinValue}>
				{#snippet children({ cells })}
					<InputOTP.Group>
						{#each cells as cell (cell)}
							<InputOTP.Slot {cell} />
						{/each}
					</InputOTP.Group>
				{/snippet}
			</InputOTP.Root>
			<Field.Description
				>{previewCopy(
					"Enter your 4-digit PIN (numbers only).",
					"输入 4 位数字 PIN 码。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-invalid>
			<Field.Label for="otp-invalid">{previewCopy("Invalid OTP", "无效的验证码")}</Field.Label>
			<InputOTP.Root id="otp-invalid" maxlength={6}>
				{#snippet children({ cells })}
					<InputOTP.Group>
						{#each cells as cell (cell)}
							<InputOTP.Slot {cell} aria-invalid />
						{/each}
					</InputOTP.Group>
				{/snippet}
			</InputOTP.Root>
			<Field.Description
				>{previewCopy(
					"This OTP field contains validation errors.",
					"验证码未通过验证。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled>
			<Field.Label for="otp-disabled-field"
				>{previewCopy("Disabled OTP", "已禁用的验证码输入框")}</Field.Label
			>
			<InputOTP.Root id="otp-disabled-field" maxlength={6} disabled>
				{#snippet children({ cells })}
					<InputOTP.Group>
						{#each cells as cell (cell)}
							<InputOTP.Slot {cell} />
						{/each}
					</InputOTP.Group>
				{/snippet}
			</InputOTP.Root>
			<Field.Description
				>{previewCopy(
					"This OTP field is currently disabled.",
					"验证码输入框目前已禁用。"
				)}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
