<script lang="ts">
	import * as Table from "$lib/registry/ui/table/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Input">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>{previewCopy("Product", "商品")}</Table.Head>
				<Table.Head>{previewCopy("Quantity", "数量")}</Table.Head>
				<Table.Head>{previewCopy("Price", "价格")}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Wireless Mouse", "无线鼠标")}</Table.Cell>
				<Table.Cell>
					<Input type="number" value="1" class="h-8 w-20" min="0" />
				</Table.Cell>
				<Table.Cell>$29.99</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Mechanical Keyboard", "机械键盘")}</Table.Cell
				>
				<Table.Cell>
					<Input type="number" value="2" class="h-8 w-20" min="0" />
				</Table.Cell>
				<Table.Cell>$129.99</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("USB-C Hub", "USB-C 扩展坞")}</Table.Cell>
				<Table.Cell>
					<Input type="number" value="1" class="h-8 w-20" min="0" />
				</Table.Cell>
				<Table.Cell>$49.99</Table.Cell>
			</Table.Row>
		</Table.Body>
	</Table.Root>
</Example>
