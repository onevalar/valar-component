<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Vertical Menu">
	<div class="flex items-center gap-2 text-sm md:gap-4">
		<div class="flex flex-col gap-1">
			<span class="font-medium">{previewCopy("Settings", "设置")}</span>
			<span class="text-xs text-muted-foreground"
				>{previewCopy("Manage preferences", "管理偏好设置")}</span
			>
		</div>
		<Separator orientation="vertical" />
		<div class="flex flex-col gap-1">
			<span class="font-medium">{previewCopy("Account", "账户")}</span>
			<span class="text-xs text-muted-foreground"
				>{previewCopy("Profile & security", "个人资料与安全")}</span
			>
		</div>
		<Separator orientation="vertical" class="hidden md:block" />
		<div class="hidden flex-col gap-1 md:flex">
			<span class="font-medium">{previewCopy("Help", "帮助")}</span>
			<span class="text-xs text-muted-foreground"
				>{previewCopy("Support & docs", "支持与文档")}</span
			>
		</div>
	</div>
</Example>
