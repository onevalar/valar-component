<script lang="ts">
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Nested">
	<ButtonGroup>
		<ButtonGroup>
			<Button aria-label={previewCopy("Add", "添加")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="PlusIcon"
					tabler="IconPlus"
					hugeicons="PlusSignIcon"
					phosphor="PlusIcon"
					remixicon="RiAddLine"
				/>
			</Button>
		</ButtonGroup>
		<ButtonGroup>
			<InputGroup.Root>
				<InputGroup.Input placeholder={previewCopy("Send a message...", "发送消息…")} />
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<InputGroup.Addon
								aria-label={previewCopy("Voice Mode", "语音模式")}
								align="inline-end"
								{...props}
							>
								<IconPlaceholder
									lucide="AudioLinesIcon"
									tabler="IconHeadphones"
									hugeicons="AudioWave01Icon"
									phosphor="MicrophoneIcon"
									remixicon="RiMicLine"
								/>
							</InputGroup.Addon>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content>{previewCopy("Voice Mode", "语音模式")}</Tooltip.Content>
				</Tooltip.Root>
			</InputGroup.Root>
		</ButtonGroup>
	</ButtonGroup>
</Example>
