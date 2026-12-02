<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Set a new milestone", "设定新目标")}</Card.Title>
		<Card.Description>
			{previewCopy(
				"Define your financial target and we'll help you pace your savings.",
				"设定理财目标，我们会帮你安排储蓄进度。"
			)}
		</Card.Description>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="goal-name">{previewCopy("Goal Name", "目标名称")}</Field.Label>
				<Input
					id="goal-name"
					placeholder={previewCopy("e.g. New Car, Home Downpayment", "例如：买新车、购房首付")}
				/>
			</Field.Field>
			<div class="grid grid-cols-2 gap-3">
				<Field.Field>
					<Field.Label for="target-amount">{previewCopy("Target Amount", "目标金额")}</Field.Label>
					<Input id="target-amount" value="$15,000" />
				</Field.Field>
				<Field.Field>
					<Field.Label for="target-date">{previewCopy("Target Date", "目标日期")}</Field.Label>
					<Input id="target-date" value={previewCopy("Dec 2025", "2025 年 12 月")} />
				</Field.Field>
			</div>
		</Field.Group>
	</Card.Content>
	<Card.Footer class="flex-col gap-2">
		<Button class="w-full">{previewCopy("Create Goal", "创建目标")}</Button>
		<Button variant="outline" class="w-full">{previewCopy("Cancel", "取消")}</Button>
	</Card.Footer>
</Card.Root>
