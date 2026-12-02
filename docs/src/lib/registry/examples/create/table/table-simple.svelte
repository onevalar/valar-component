<script lang="ts">
	import * as Table from "$lib/registry/ui/table/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Simple">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>{previewCopy("Name", "姓名")}</Table.Head>
				<Table.Head>{previewCopy("Email", "电子邮件")}</Table.Head>
				<Table.Head class="text-right">{previewCopy("Role", "角色")}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Cell class="font-medium">Sarah Chen</Table.Cell>
				<Table.Cell>sarah.chen@acme.com</Table.Cell>
				<Table.Cell class="text-right">{previewCopy("Admin", "管理员")}</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">Marc Rodriguez</Table.Cell>
				<Table.Cell>marcus.rodriguez@acme.com</Table.Cell>
				<Table.Cell class="text-right">{previewCopy("User", "用户")}</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">Emily Watson</Table.Cell>
				<Table.Cell>emily.watson@acme.com</Table.Cell>
				<Table.Cell class="text-right">{previewCopy("User", "用户")}</Table.Cell>
			</Table.Row>
		</Table.Body>
	</Table.Root>
</Example>
