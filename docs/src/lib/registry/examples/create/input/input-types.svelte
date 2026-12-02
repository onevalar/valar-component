<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Input Types">
	<div class="flex w-full flex-col gap-6">
		<Field.Field>
			<Field.Label for="input-demo-password">{previewCopy("Password", "密码")}</Field.Label>
			<Input.Root
				id="input-demo-password"
				type="password"
				placeholder={previewCopy("Password", "密码")}
			/>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-tel">{previewCopy("Phone", "电话")}</Field.Label>
			<Input.Root id="input-demo-tel" type="tel" placeholder="+1 (555) 123-4567" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-url">{previewCopy("URL", "网址")}</Field.Label>
			<Input.Root id="input-demo-url" type="url" placeholder="https://example.com" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-search">{previewCopy("Search", "搜索")}</Field.Label>
			<Input.Root
				id="input-demo-search"
				type="search"
				placeholder={previewCopy("Search", "搜索")}
			/>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-number">{previewCopy("Number", "数字")}</Field.Label>
			<Input.Root id="input-demo-number" type="number" placeholder="123" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-date">{previewCopy("Date", "日期")}</Field.Label>
			<Input.Root id="input-demo-date" type="date" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-time">{previewCopy("Time", "时间")}</Field.Label>
			<Input.Root id="input-demo-time" type="time" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-demo-file">{previewCopy("File", "文件")}</Field.Label>
			<Input.Root id="input-demo-file" type="file" />
		</Field.Field>
	</div>
</Example>
