<script lang="ts">
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Empty.Root class="w-full">
	<Empty.Header>
		<Empty.Media variant="icon">
			<Spinner />
		</Empty.Media>
		<Empty.Title>{chinese ? "正在处理请求" : "Processing your request"}</Empty.Title>
		<Empty.Description>
			{chinese
				? "正在处理请求，请稍候。请勿刷新页面。"
				: "Please wait while we process your request. Do not refresh the page."}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button variant="outline" size="sm">{chinese ? "取消" : "Cancel"}</Button>
	</Empty.Content>
</Empty.Root>
