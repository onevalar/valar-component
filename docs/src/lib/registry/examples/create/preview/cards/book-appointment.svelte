<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Book Appointment", "预约就诊")}</Card.Title>
		<Card.Description
			>{previewCopy("Dr. Sarah Chen · Cardiology", "Sarah Chen 医生 · 心脏科")}</Card.Description
		>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<Field.Group>
			<Field.Field>
				<Field.Label
					>{previewCopy("Available on March 18, 2026", "2026 年 3 月 18 日可预约")}</Field.Label
				>
				<ToggleGroup.Root type="multiple" value={["slot-0"]} spacing={2}>
					<ToggleGroup.Item value="slot-0">{previewCopy("9:00 AM", "上午 9:00")}</ToggleGroup.Item>
					<ToggleGroup.Item value="slot-1">{previewCopy("10:30 AM", "上午 10:30")}</ToggleGroup.Item
					>
					<ToggleGroup.Item value="slot-2">{previewCopy("11:00 AM", "上午 11:00")}</ToggleGroup.Item
					>
					<ToggleGroup.Item value="slot-3">{previewCopy("1:30 PM", "下午 1:30")}</ToggleGroup.Item>
				</ToggleGroup.Root>
			</Field.Field>
		</Field.Group>
		<Alert.Root>
			<Alert.Title>{previewCopy("New patient?", "初次就诊？")}</Alert.Title>
			<Alert.Description
				>{previewCopy("Please arrive 15 minutes early.", "请提前 15 分钟到达。")}</Alert.Description
			>
		</Alert.Root>
	</Card.Content>
	<Card.Footer>
		<Button class="w-full">{previewCopy("Book Appointment", "预约就诊")}</Button>
	</Card.Footer>
</Card.Root>
