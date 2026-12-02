<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Meeting Notes">
	<Card.Root class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title>{previewCopy("Meeting Notes", "会议记录")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"Transcript from the meeting with the client.",
					"与客户开会时的文字记录。"
				)}</Card.Description
			>
			<Card.Action>
				<Button.Root variant="outline" size="sm">
					<IconPlaceholder
						lucide="CaptionsIcon"
						tabler="IconTextCaption"
						hugeicons="TextCheckIcon"
						phosphor="TextTIcon"
						remixicon="RiClosedCaptioningLine"
					/>
					{previewCopy("Transcribe", "转录")}
				</Button.Root>
			</Card.Action>
		</Card.Header>
		<Card.Content>
			<p>
				{previewCopy(
					"Client requested dashboard redesign with focus on mobile responsiveness.",
					"客户希望重新设计仪表盘，重点改善移动端体验。"
				)}
			</p>
			<ol class="mt-4 flex list-decimal flex-col gap-2 pl-6">
				<li>
					{previewCopy(
						"New analytics widgets for daily/weekly metrics",
						"新增按日、按周展示指标的分析组件"
					)}
				</li>
				<li>{previewCopy("Simplified navigation menu", "简化导航菜单")}</li>
				<li>{previewCopy("Dark mode support", "支持深色模式")}</li>
				<li>{previewCopy("Timeline: 6 weeks", "工期：6 周")}</li>
				<li>
					{previewCopy("Follow-up meeting scheduled for next Tuesday", "下次跟进会议定于下周二")}
				</li>
			</ol>
		</Card.Content>
		<Card.Footer>
			<Avatar.Group>
				<Avatar.Root>
					<Avatar.Image src="/favicon.svg" alt="Valar" />
					<Avatar.Fallback>CN</Avatar.Fallback>
				</Avatar.Root>
				<Avatar.Root>
					<Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
					<Avatar.Fallback>LR</Avatar.Fallback>
				</Avatar.Root>
				<Avatar.Root>
					<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
					<Avatar.Fallback>ER</Avatar.Fallback>
				</Avatar.Root>
				<Avatar.GroupCount>+8</Avatar.GroupCount>
			</Avatar.Group>
		</Card.Footer>
	</Card.Root>
</Example>
