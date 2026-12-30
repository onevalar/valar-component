<script lang="ts">
	import Check from "@lucide/svelte/icons/check";
	import Play from "@lucide/svelte/icons/play";
	import Plus from "@lucide/svelte/icons/plus";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import { wb } from "../copy.js";
	import type { Example } from "./canvas.js";
	let { example: e, change }: { example: Example; change: (patch: Partial<Example>) => void } =
		$props();
	const motions = ["fast", "normal", "slow", "interaction"] as const;
	const swatches = ["blue", "teal", "green", "yellow", "orange", "red", "indigo", "pink", "slate"];
	const states = $derived([
		{ key: "info", name: wb("信息", "Info") },
		{ key: "success", name: wb("成功", "Success") },
		{ key: "warning", name: wb("警告", "Warning") },
		{ key: "destructive", name: wb("危险", "Danger") },
	]);
	const variants = $derived([
		{ key: "default", name: wb("主要", "Primary") },
		{ key: "outline", name: wb("描边", "Outline") },
		{ key: "secondary", name: wb("次要", "Secondary") },
		{ key: "ghost", name: wb("轻量", "Ghost") },
		{ key: "destructive", name: wb("危险", "Danger") },
		{ key: "link", name: wb("链接", "Link") },
	] as const);
	function count() {
		change({ count: (e.count + 1) % 1000 });
	}
</script>

<div class="grid min-w-0 gap-4">
	<Card.Root>
		<Card.Header>
			<Card.Title>{wb("按钮", "Buttons")}</Card.Title>
			<Card.Description
				>{wb(
					"悬停或按 Tab 查看交互状态。点击按钮试用。",
					"Hover or press Tab to inspect each action. Click to try it."
				)}</Card.Description
			>
			<Card.Action
				><Badge variant="secondary" aria-live="polite">{wb("点击 ", "Clicks ")}{e.count}</Badge
				></Card.Action
			>
		</Card.Header>
		<Card.Content class="grid gap-4">
			<div class="line">
				{#each variants as v (v.key)}
					<Button variant={v.key} onclick={count}>{v.name}</Button>
				{/each}
			</div>
			<div class="line border-t pt-4">
				{#each ["xs", "sm", "default", "lg"] as const as size (size)}
					<Button {size} onclick={count}
						><Plus data-icon="inline-start" />{wb("新建", "Create")}</Button
					>
				{/each}
			</div>
			<div class="line border-t pt-4">
				<Button loading>{wb("保存中", "Saving")}</Button>
				<Button disabled>{wb("已禁用", "Disabled")}</Button>
				<Button disabled variant="outline">{wb("已禁用", "Disabled")}</Button>
				<Toggle pressed={e.star} onPressedChange={(star) => change({ star })}>
					{#if e.star}<Check />{wb("已选择", "Selected")}{:else}{wb("选择", "Select")}{/if}
				</Toggle>
			</div>
		</Card.Content>
	</Card.Root>
	<div class="split">
		<Card.Root>
			<Card.Header><Card.Title>{wb("输入状态", "Text fields")}</Card.Title></Card.Header>
			<Card.Content class="grid gap-4">
				<div class="stack">
					<Label for="value">{wb("可编辑", "Editable")}</Label>
					<Input
						id="value"
						value={e.value}
						maxlength={120}
						placeholder={wb("输入内容…", "Type something…")}
						oninput={(ev) => change({ value: ev.currentTarget.value })}
					/>
				</div>
				<div class="stack">
					<Label for="readonly">{wb("只读", "Read only")}</Label>
					<Input id="readonly" readonly value="Valar Studio" />
				</div>
				<div class="stack">
					<Label for="locked">{wb("已禁用", "Disabled")}</Label>
					<Input id="locked" disabled value="Valar Studio" />
				</div>
				<div class="stack">
					<Label for="invalid">{wb("校验失败", "Invalid")}</Label>
					<Input id="invalid" aria-invalid="true" aria-describedby="error" value="team@" />
					<p id="error" class="text-xs text-destructive">
						{wb("请输入完整邮箱。", "Enter a valid email.")}
					</p>
				</div>
			</Card.Content>
		</Card.Root>
		<Card.Root>
			<Card.Header><Card.Title>{wb("选择与切换", "Selection")}</Card.Title></Card.Header>
			<Card.Content class="grid gap-5">
				{#each [wb("可交互", "Interactive"), wb("部分选中", "Mixed"), wb("禁用", "Disabled"), wb("禁用且选中", "Disabled, on")] as name, i (name)}
					<div class="flex min-h-7 items-center justify-between gap-3">
						<span class="text-sm">{name}</span>
						<div class="line">
							<Checkbox
								aria-label={name}
								disabled={i > 1}
								indeterminate={i === 1 && e.mixed === "mixed"}
								checked={i === 0 ? e.check : i === 1 ? e.mixed === true : i === 3}
								onCheckedChange={(check) =>
									change(
										i === 1
											? { mixed: e.mixed === false ? "mixed" : check }
											: { check, submitted: false }
									)}
							/>
							{#if i !== 1}
								<Switch
									aria-label={name}
									disabled={i > 1}
									checked={i === 0 ? e.notifications : i === 3}
									onCheckedChange={(notifications) => change({ notifications })}
								/>
							{/if}
						</div>
					</div>
				{/each}
				<div class="line border-t pt-4">
					{#each states as state (state.key)}
						<span
							class="rounded-full px-2.5 py-1 text-xs font-medium"
							style:background-color={"var(--" + state.key + ")"}
							style:color={"var(--" + state.key + "-foreground)"}>{state.name}</span
						>
					{/each}
				</div>
			</Card.Content>
		</Card.Root>
	</div>
	<div class="split">
		<Card.Root>
			<Card.Header>
				<Card.Title>{wb("动效节奏", "Motion")}</Card.Title>
				<Card.Action>
					<Button variant="outline" size="sm" onclick={() => change({ motion: !e.motion })}
						><Play />{wb("播放", "Play")}</Button
					>
				</Card.Action>
			</Card.Header>
			<Card.Content class="grid gap-4">
				{#each motions as motion (motion)}
					<div class="stack">
						<code class="text-xs text-muted-foreground">{motion}</code>
						<div class="rounded-full bg-muted p-1">
							<div
								class="track"
								class:end={e.motion}
								style:transition-duration={"var(--motion-duration-" + motion + ")"}
								style:transition-timing-function={motion === "interaction"
									? "var(--motion-ease-standard)"
									: e.motion
										? "var(--motion-ease-enter)"
										: "var(--motion-ease-exit)"}
							>
								<div class="size-3 rounded-full bg-primary"></div>
							</div>
						</div>
					</div>
				{/each}
			</Card.Content>
		</Card.Root>
		<Card.Root>
			<Card.Header><Card.Title>{wb("标签与图表", "Palette & charts")}</Card.Title></Card.Header>
			<Card.Content class="grid gap-4">
				<div class="grid grid-cols-9 gap-1">
					{#each swatches as key (key)}
						<span
							title={key}
							class="aspect-square rounded-md"
							style:background-color={"var(--" + key + ")"}
						></span>
					{/each}
				</div>
				<div
					class="flex h-28 items-end justify-between gap-2"
					aria-label={wb("图表色板", "Chart colors")}
					role="img"
				>
					{#each [52, 81, 65, 98, 37] as n, i (i)}
						<span
							class="flex-1 rounded-t-md"
							title={"chart-" + (i + 1)}
							style:height={n + "%"}
							style:background-color={"var(--chart-" + (i + 1) + ")"}
						></span>
					{/each}
				</div>
				<div
					class="line rounded-lg border border-sidebar-border bg-sidebar p-2 text-xs text-sidebar-foreground"
				>
					{wb("侧栏", "Sidebar")}
					<span class="rounded-md bg-sidebar-accent px-2 py-1.5 text-sidebar-accent-foreground"
						>{wb("选中", "Selected")}</span
					>
					<span class="rounded-md bg-sidebar-primary px-2 py-1.5 text-sidebar-primary-foreground"
						>{wb("主要", "Primary")}</span
					>
				</div>
			</Card.Content>
		</Card.Root>
	</div>
</div>

<style>
	.line {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: calc(2.5 * var(--spacing));
	}
	.stack {
		display: grid;
		gap: calc(2 * var(--spacing));
		min-width: 0;
	}
	.split {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: calc(4 * var(--spacing));
	}
	.track {
		width: calc(100% - 0.75rem);
		transition-property: transform;
	}
	.end {
		transform: translateX(100%);
	}
	@media (max-width: 670px) {
		.split {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.track {
			transition: none !important;
		}
	}
</style>
