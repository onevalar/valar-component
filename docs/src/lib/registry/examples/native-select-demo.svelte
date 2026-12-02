<script lang="ts">
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";

	let {
		todo = "Todo",
		done = "Done",
		status = "Status",
		cancelled = "Cancelled",
		inProgress = "In Progress",
		selectStatus = "Select status",
	} = $props();
</script>

<NativeSelect.Root aria-label={status}>
	<NativeSelect.Option value="">{selectStatus}</NativeSelect.Option>
	<NativeSelect.Option value="todo">{todo}</NativeSelect.Option>
	<NativeSelect.Option value="in-progress">{inProgress}</NativeSelect.Option>
	<NativeSelect.Option value="done">{done}</NativeSelect.Option>
	<NativeSelect.Option value="cancelled">{cancelled}</NativeSelect.Option>
</NativeSelect.Root>
