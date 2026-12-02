<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Kbd } from "$lib/registry/ui/kbd/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
</script>

<Card.Root>
	<Card.Content>
		<div class="flex flex-col gap-3">
			<div class="text-sm font-medium">{previewCopy("Shortcuts", "快捷键")}</div>
			<div class="flex flex-col gap-2">
				<div class="flex items-center justify-between text-sm text-muted-foreground">
					<span>{previewCopy("Search", "搜索")}</span>
					<div class="flex gap-1">
						<Kbd>⌘</Kbd>
						<Kbd>K</Kbd>
					</div>
				</div>
				<Separator />
				<div class="flex items-center justify-between text-sm text-muted-foreground">
					<span>{previewCopy("Quick Actions", "快捷操作")}</span>
					<div class="flex gap-1">
						<Kbd>⌘</Kbd>
						<Kbd>J</Kbd>
					</div>
				</div>
				<Separator />
				<div class="flex items-center justify-between text-sm text-muted-foreground">
					<span>{previewCopy("New File", "新建文件")}</span>
					<div class="flex gap-1">
						<Kbd>⌘</Kbd>
						<Kbd>N</Kbd>
					</div>
				</div>
				<Separator />
				<div class="flex items-center justify-between text-sm text-muted-foreground">
					<span>{previewCopy("Save", "保存")}</span>
					<div class="flex gap-1">
						<Kbd>⌘</Kbd>
						<Kbd>S</Kbd>
					</div>
				</div>
				<Separator />
				<div class="flex items-center justify-between text-sm text-muted-foreground">
					<span>{previewCopy("Toggle Sidebar", "切换侧边栏")}</span>
					<div class="flex gap-1">
						<Kbd>⌘</Kbd>
						<Kbd>B</Kbd>
					</div>
				</div>
			</div>
		</div>
	</Card.Content>
</Card.Root>
