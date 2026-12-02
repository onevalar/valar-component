<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Actions">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>{previewCopy("Product", "商品")}</Table.Head>
				<Table.Head>{previewCopy("Price", "价格")}</Table.Head>
				<Table.Head class="text-right">{previewCopy("Actions", "操作")}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Wireless Mouse", "无线鼠标")}</Table.Cell>
				<Table.Cell>$29.99</Table.Cell>
				<Table.Cell class="text-right">
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Button variant="ghost" size="icon-sm" {...props}>
									<IconPlaceholder
										lucide="MoreHorizontalIcon"
										tabler="IconDots"
										hugeicons="MoreHorizontalCircle01Icon"
										phosphor="DotsThreeOutlineIcon"
										remixicon="RiMoreLine"
									/>
									<span class="sr-only">{previewCopy("Open menu", "打开菜单")}</span>
								</Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="end">
							<DropdownMenu.Item>{previewCopy("Edit", "编辑")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Duplicate", "创建副本")}</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item variant="destructive"
								>{previewCopy("Delete", "删除")}</DropdownMenu.Item
							>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Mechanical Keyboard", "机械键盘")}</Table.Cell
				>
				<Table.Cell>$129.99</Table.Cell>
				<Table.Cell class="text-right">
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Button variant="ghost" size="icon-sm" {...props}>
									<IconPlaceholder
										lucide="MoreHorizontalIcon"
										tabler="IconDots"
										hugeicons="MoreHorizontalCircle01Icon"
										phosphor="DotsThreeOutlineIcon"
										remixicon="RiMoreLine"
									/>
									<span class="sr-only">{previewCopy("Open menu", "打开菜单")}</span>
								</Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="end">
							<DropdownMenu.Item>{previewCopy("Edit", "编辑")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Duplicate", "创建副本")}</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item variant="destructive"
								>{previewCopy("Delete", "删除")}</DropdownMenu.Item
							>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("USB-C Hub", "USB-C 扩展坞")}</Table.Cell>
				<Table.Cell>$49.99</Table.Cell>
				<Table.Cell class="text-right">
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Button variant="ghost" size="icon-sm" {...props}>
									<IconPlaceholder
										lucide="MoreHorizontalIcon"
										tabler="IconDots"
										hugeicons="MoreHorizontalCircle01Icon"
										phosphor="DotsThreeOutlineIcon"
										remixicon="RiMoreLine"
									/>
									<span class="sr-only">{previewCopy("Open menu", "打开菜单")}</span>
								</Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="end">
							<DropdownMenu.Item>{previewCopy("Edit", "编辑")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Duplicate", "创建副本")}</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item variant="destructive"
								>{previewCopy("Delete", "删除")}</DropdownMenu.Item
							>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Table.Cell>
			</Table.Row>
		</Table.Body>
	</Table.Root>
</Example>
