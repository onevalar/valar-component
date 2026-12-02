<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { SEPARATOR_SPEC } from "./separator-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	let states = $state({ current: { decorative: false }, before: { decorative: false } });
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"粗细分横向／纵向编辑；长度和父级高度由场景决定，颜色继续使用全局 border token。装饰模式不保存为样式。",
				"Horizontal and vertical thickness can be edited separately. The parent controls length and height. Color follows the global border token. Decorative mode is not saved as a style.",
			)}
		</p>
		<div>
			<Button
				variant="outline"
				aria-pressed={states[pane].decorative}
				onclick={() => (states[pane].decorative = !states[pane].decorative)}
			>
				{states[pane].decorative
					? wb("切换为语义分隔", "Use semantic separator")
					: wb("切换为装饰分隔", "Use decorative separator")}
			</Button>
		</div>
		<section
			class="grid min-w-0 gap-4 text-sm"
			aria-label={wb("可切换语义的分隔线", "Separator with switchable semantics")}
		>
			<h3 class="font-medium">
				{states[pane].decorative
					? wb("装饰分隔", "Decorative separator")
					: wb("语义分隔", "Semantic separator")}
				{wb("· 横向与纵向", "· Horizontal and vertical")}
			</h3>
			<p>{wb("账户信息", "Account information")}</p>
			<Separator decorative={states[pane].decorative} orientation="horizontal" />
			<p>{wb("通知偏好", "Notification preferences")}</p>
			<div class="flex min-h-16 min-w-0 items-stretch gap-4">
				<span class="min-w-0 flex-1 break-words">{wb("个人资料", "Profile")}</span>
				<Separator decorative={states[pane].decorative} orientation="vertical" />
				<span class="min-w-0 flex-1 break-words">{wb("团队权限", "Team permissions")}</span>
			</div>
		</section>
		<section
			class="grid min-w-0 gap-4 text-sm"
			aria-label={wb("纯装饰分隔线", "Decorative-only separator")}
		>
			<h3 class="font-medium">
				{wb("纯装饰 · 读屏忽略", "Decorative · Ignored by screen readers")}
			</h3>
			<Separator decorative orientation="horizontal" />
			<div class="flex min-h-12 min-w-0 items-stretch gap-4">
				<span class="min-w-0 flex-1">{wb("已更新", "Updated")}</span>
				<Separator decorative orientation="vertical" />
				<span class="min-w-0 flex-1">{wb("今天", "Today")}</span>
			</div>
		</section>
		<p role="status" class="text-xs text-muted-foreground">
			{wb("第一组分隔线：", "First group of separators: ")}{states[pane].decorative
				? wb("纯装饰，无 separator 角色。", "Decorative only, with no separator role.")
				: wb(
						"保留 separator 角色与纵向方向语义。",
						"Retains the separator role and vertical orientation semantics.",
					)}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={SEPARATOR_SPEC} {canvas}>{@render children()}</ComponentTuner>
