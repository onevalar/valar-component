<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { getLocale } from "$lib/i18n/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>
			{#if getLocale() === "zh"}
				借助 <strong>Vercel Agent</strong>，<strong>更快速、安全地交付</strong>
			{:else}
				<strong>Ship faster &amp; safer</strong> with <strong>Vercel Agent</strong>
			{/if}
		</Card.Title>
		<Card.Description>
			{previewCopy("Your use is subject to Vercel's", "使用本服务须遵守 Vercel 的")}
			<a href="https://vercel.com/legal" class="underline"
				>{previewCopy("Public Beta Agreement", "公开测试协议")}</a
			>
			{previewCopy("and", "和")}
			<a href="https://vercel.com/legal/ai-terms" class="underline"
				>{previewCopy("AI Product Terms", "AI 产品条款")}</a
			>.
		</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<Item.Group class="gap-0">
			<Item.Root size="xs" class="px-0">
				<Item.Media variant="icon" class="self-start">
					<IconPlaceholder
						lucide="CheckCircle2Icon"
						tabler="IconCircleCheckFilled"
						hugeicons="CheckmarkCircle02Icon"
						phosphor="CheckCircleIcon"
						remixicon="RiCheckboxCircleLine"
						class="size-5 fill-primary text-primary-foreground"
					/>
				</Item.Media>
				<Item.Content>
					<Item.Title
						class="inline leading-relaxed font-normal text-muted-foreground *:[strong]:font-medium *:[strong]:text-foreground"
					>
						<strong>{previewCopy("Code reviews", "代码审查")}</strong>
						{previewCopy("with full codebase context to catch", "结合完整代码上下文，发现")}
						<strong>{previewCopy("hard-to-find", "难以察觉的")}</strong>
						{previewCopy("bugs.", "缺陷。")}
					</Item.Title>
				</Item.Content>
			</Item.Root>
			<Item.Root size="xs" class="px-0">
				<Item.Media variant="icon" class="self-start">
					<IconPlaceholder
						lucide="CheckCircle2Icon"
						tabler="IconCircleCheckFilled"
						hugeicons="CheckmarkCircle02Icon"
						phosphor="CheckCircleIcon"
						remixicon="RiCheckboxCircleLine"
						class="size-5 fill-primary text-primary-foreground"
					/>
				</Item.Media>
				<Item.Content>
					<Item.Title
						class="inline leading-relaxed font-normal text-muted-foreground *:[strong]:font-medium *:[strong]:text-foreground"
					>
						<strong>{previewCopy("Code suggestions", "代码建议")}</strong>
						{previewCopy("validated in sandboxes before you merge.", "在合并前通过沙盒验证。")}
					</Item.Title>
				</Item.Content>
			</Item.Root>
			<Item.Root size="xs" class="px-0">
				<Item.Media variant="icon" class="self-start">
					<IconPlaceholder
						lucide="CheckCircle2Icon"
						tabler="IconCircleCheckFilled"
						hugeicons="CheckmarkCircle02Icon"
						phosphor="CheckCircleIcon"
						remixicon="RiCheckboxCircleLine"
						class="size-5 fill-primary text-primary-foreground"
					/>
				</Item.Media>
				<Item.Content>
					<Item.Title
						class="inline leading-relaxed font-normal text-muted-foreground *:[strong]:font-medium *:[strong]:text-foreground"
					>
						<strong>{previewCopy("Root-cause analysis", "根因分析")}</strong>
						{previewCopy(
							"for production issues with deployment context.",
							"结合部署上下文，定位生产环境问题。"
						)}
						<Badge variant="secondary" class="ml-1 bg-chart-1 text-chart-5">
							{previewCopy("Requires Observability Plus", "需要 Observability Plus")}
						</Badge>
					</Item.Title>
				</Item.Content>
			</Item.Root>
		</Item.Group>
		<Alert.Root>
			<Alert.Description>
				{previewCopy(
					"Pro teams get $100 in Vercel Agent trial credit for 2 weeks after activation.",
					"Pro 团队激活后可获得 $100 的 Vercel Agent 试用额度，有效期为两周。"
				)}
			</Alert.Description>
		</Alert.Root>
	</Card.Content>
	<Card.Footer class="justify-end gap-2">
		<Button variant="outline">{previewCopy("Cancel", "取消")}</Button>
		<Button>{previewCopy("Enable with $100 credits", "启用并领取 $100 额度")}</Button>
	</Card.Footer>
</Card.Root>
