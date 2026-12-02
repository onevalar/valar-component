<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Stepper } from "$lib/registry/ui/stepper/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { STEPPER_SPEC } from "./stepper-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	type Pane = "current" | "before";
	const steps = [
		{
			id: "prepare",
			title: wb("准备资料", "Prepare details"),
			description: wb("填写本地演示名称", "Enter a local demo name"),
		},
		{
			id: "verify",
			title: wb("校验配置", "Validate setup"),
			description: wb("首次失败，再次重试通过", "First attempt fails; retry to pass"),
		},
		{
			id: "done",
			title: wb("完成", "Complete"),
			description: wb("不发送请求", "No requests sent"),
		},
		{ id: "disabled", title: wb("未启用", "Not enabled"), disabled: true },
	];
	let states = $state({
		current: { value: "prepare", name: "", attempts: 0, vertical: false, rtl: false },
		before: { value: "prepare", name: "", attempts: 0, vertical: false, rtl: false },
	});
	function guard(pane: Pane) {
		return async (from: string, _to: string, signal: AbortSignal) => {
			if (from === "prepare")
				return states[pane].name.trim()
					? true
					: wb("请填写演示名称再继续。", "Enter a demo name before continuing.");
			if (from !== "verify") return true;
			await new Promise<void>((resolve, reject) => {
				if (signal.aborted) {
					reject(new DOMException(wb("已取消", "Canceled"), "AbortError"));
					return;
				}
				const timer = setTimeout(() => {
					signal.removeEventListener("abort", abort);
					resolve();
				}, 1200);
				function abort() {
					clearTimeout(timer);
					reject(new DOMException(wb("已取消", "Canceled"), "AbortError"));
				}
				signal.addEventListener("abort", abort, { once: true });
			});
			states[pane].attempts++;
			return (
				states[pane].attempts > 1 ||
				wb(
					"首次本地校验失败，请重试；等待时可返回上一步取消。",
					"First local validation failed. Retry, or go back while waiting to cancel.",
				)
			);
		};
	}
	// Stable references: changing tuning CSS or pane controls must not replace the guard.
	const guards = { current: guard("current"), before: guard("before") };
</script>

{#snippet canvas(pane: Pane)}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"本地流程：空名称会被门禁阻止，校验步骤首次失败、重试成功。等待时返回可取消，隐藏面板保持挂载、输入值保留。两侧完全独立，无网络请求。",
				"Enter a name to continue. Validation fails on the first attempt and succeeds on retry. Go back while waiting to cancel. Hidden panels stay mounted and keep their inputs. The panes are independent and send no requests.",
			)}
		</p>
		<div class="flex flex-wrap gap-2">
			<Button
				size="sm"
				variant="outline"
				aria-pressed={states[pane].vertical}
				onclick={() => (states[pane].vertical = !states[pane].vertical)}
				>{wb("纵向步骤", "Vertical steps")}</Button
			>
			<Button
				size="sm"
				variant="outline"
				aria-pressed={states[pane].rtl}
				onclick={() => (states[pane].rtl = !states[pane].rtl)}
				>{wb("从右到左", "Right to left")}</Button
			>
		</div>
		<Stepper
			{steps}
			bind:value={states[pane].value}
			beforeChange={guards[pane]}
			messages={{
				incomplete: wb("请先完成此步骤再继续。", "Complete this step before continuing."),
				failed: wb("无法继续，请重试。", "Unable to continue. Try again."),
				validating: wb("正在验证此步骤", "Validating this step"),
				progress: (current, total) =>
					wb(`第 ${current} 步，共 ${total} 步`, `Step ${current} of ${total}`),
			}}
			orientation={states[pane].vertical ? "vertical" : "horizontal"}
			dir={states[pane].rtl ? "rtl" : "ltr"}
			aria-label={workbenchChinese()
				? `${pane === "current" ? "草稿" : "对照"}本地配置流程`
				: `${pane === "current" ? "Draft" : "Baseline"} local setup`}
		>
			{#snippet children({ step, index, pending, next, previous })}
				<div class="grid min-w-0 gap-4 rounded-md border p-4">
					<h3 class="text-sm font-medium">{step.title}</h3>
					{#if step.id === "prepare"}
						<label for={`${id}-${pane}-name`} class="text-sm">{wb("演示名称", "Demo name")}</label>
						<Input
							id={`${id}-${pane}-name`}
							bind:value={states[pane].name}
							placeholder={wb("例如：本地配置", "For example: Local setup")}
						/>
					{:else if step.id === "verify"}
						<p class="text-sm text-muted-foreground">
							{wb("名称：", "Name: ")}{states[pane].name}{wb(
								"。下一步会等待1.2秒；返回可取消，不计入失败次数。",
								". The next step takes 1.2 seconds. Going back cancels it without counting a failed attempt.",
							)}
						</p>
					{:else if step.id === "done"}
						<p class="text-sm">
							{states[pane].name}
							{wb("已在本地通过校验。", "Local validation passed.")}
						</p>
					{/if}
					<p role="status" class="text-xs text-muted-foreground">
						{pending
							? wb("正在本地校验，可返回取消…", "Validating locally. Go back to cancel…")
							: workbenchChinese()
								? `已完成校验尝试：${states[pane].attempts}`
								: `Completed validation attempts: ${states[pane].attempts}`}
					</p>
					<div class="flex flex-wrap gap-2">
						<Button variant="outline" disabled={index === 0} onclick={previous}
							>{wb("上一步／取消等待", "Previous / cancel wait")}</Button
						>
						<Button disabled={pending || index >= 2} onclick={next}
							>{pending ? wb("校验中…", "Validating…") : wb("下一步／重试", "Next / retry")}</Button
						>
					</div>
				</div>
			{/snippet}
		</Stepper>
	</div>
{/snippet}

<ComponentTuner spec={STEPPER_SPEC} {canvas}>{@render children()}</ComponentTuner>
