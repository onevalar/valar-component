<script lang="ts">
	import RotateCCWIcon from "@lucide/svelte/icons/rotate-ccw";
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import Metadata from "$lib/components/metadata.svelte";
	import { t } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import {
		CodeViewer,
		MaxLengthSelector,
		ModelSelector,
		PresetActions,
		PresetSave,
		PresetSelector,
		PresetShare,
		TemperatureSelector,
		TopPSelector,
	} from "./(components)/index.js";
	import { models, types } from "./(data)/models.js";
	import { presets } from "./(data)/presets.js";
	import MobilePreview from "../mobile-preview.svelte";
	import { copy } from "../copy.js";

	const title = $derived(t("examples.playground"));
	const description = $derived(
		copy("The OpenAI Playground build using the components.", "使用组件搭建的 OpenAI 演练场。")
	);
</script>

<Metadata
	{title}
	{description}
	ogImage={{
		url: `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
	}}
/>

<MobilePreview example="playground" />
<div class="hidden h-full flex-col md:flex">
	<div
		class="container flex flex-col items-start justify-between space-y-2 py-4 sm:flex-row sm:items-center sm:space-y-0 md:h-16"
	>
		<h2 class="shrink-0 text-lg font-semibold">{t("examples.playground")}</h2>
		<div class="ms-auto flex w-full space-x-2 sm:justify-end">
			<PresetSelector {presets} />
			<PresetSave />
			<div class="hidden space-x-2 md:flex">
				<CodeViewer />
				<PresetShare />
			</div>
			<PresetActions />
		</div>
	</div>
	<Separator />
	<Tabs.Root value="complete" class="flex-1">
		<div class="container h-full py-6">
			<div class="grid h-full items-stretch gap-6 md:grid-cols-[1fr_200px]">
				<div class="hidden flex-col space-y-4 sm:flex md:order-2">
					<div class="grid gap-2">
						<HoverCard.Root openDelay={200}>
							<HoverCard.Trigger>
								{#snippet child({ props })}
									<span
										class="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
										{...props}
									>
										{copy("Mode", "模式")}
									</span>
								{/snippet}
							</HoverCard.Trigger>
							<HoverCard.Content class="w-[320px] text-sm" side="left">
								{copy(
									"Choose the interface that best suits your task. You can provide: a simple prompt to complete, starting and ending text to insert a completion within, or some text with instructions to edit it.",
									"选择适合任务的模式：输入提示词以补全文本，提供开头和结尾以插入内容，或提供原文及指令进行编辑。"
								)}
							</HoverCard.Content>
						</HoverCard.Root>
						<Tabs.List class="grid grid-cols-3">
							<Tabs.Trigger value="complete">
								<span class="sr-only">{copy("Complete", "补全")}</span>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 20 20"
									fill="none"
									class="size-5"
								>
									<rect x="4" y="3" width="12" height="2" rx="1" fill="currentColor" />
									<rect x="4" y="7" width="12" height="2" rx="1" fill="currentColor" />
									<rect x="4" y="11" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="4" y="15" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="8.5" y="11" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="8.5" y="15" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="13" y="11" width="3" height="2" rx="1" fill="currentColor" />
								</svg>
							</Tabs.Trigger>
							<Tabs.Trigger value="insert">
								<span class="sr-only">{copy("Insert", "插入")}</span>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 20 20"
									fill="none"
									class="size-5"
								>
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M14.491 7.769a.888.888 0 0 1 .287.648.888.888 0 0 1-.287.648l-3.916 3.667a1.013 1.013 0 0 1-.692.268c-.26 0-.509-.097-.692-.268L5.275 9.065A.886.886 0 0 1 5 8.42a.889.889 0 0 1 .287-.64c.181-.17.427-.267.683-.269.257-.002.504.09.69.258L8.903 9.87V3.917c0-.243.103-.477.287-.649.183-.171.432-.268.692-.268.26 0 .509.097.692.268a.888.888 0 0 1 .287.649V9.87l2.245-2.102c.183-.172.432-.269.692-.269.26 0 .508.097.692.269Z"
										fill="currentColor"
									/>
									<rect x="4" y="15" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="8.5" y="15" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="13" y="15" width="3" height="2" rx="1" fill="currentColor" />
								</svg>
							</Tabs.Trigger>
							<Tabs.Trigger value="edit">
								<span class="sr-only">{copy("Edit", "编辑")}</span>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 20 20"
									fill="none"
									class="size-5"
								>
									<rect x="4" y="3" width="12" height="2" rx="1" fill="currentColor" />
									<rect x="4" y="7" width="12" height="2" rx="1" fill="currentColor" />
									<rect x="4" y="11" width="3" height="2" rx="1" fill="currentColor" />
									<rect x="4" y="15" width="4" height="2" rx="1" fill="currentColor" />
									<rect x="8.5" y="11" width="3" height="2" rx="1" fill="currentColor" />
									<path
										d="M17.154 11.346a1.182 1.182 0 0 0-1.671 0L11 15.829V17.5h1.671l4.483-4.483a1.182 1.182 0 0 0 0-1.671Z"
										fill="currentColor"
									/>
								</svg>
							</Tabs.Trigger>
						</Tabs.List>
					</div>
					<ModelSelector {types} {models} />
					<TemperatureSelector type="single" value={0.56} />
					<MaxLengthSelector type="single" value={256} />
					<TopPSelector type="single" value={0.9} />
				</div>
				<div class="md:order-1">
					<Tabs.Content value="complete" class="mt-0 border-0 p-0">
						<div class="flex h-full flex-col space-y-4">
							<Textarea
								placeholder={copy(
									"Write a tagline for an ice cream shop",
									"为一家冰淇淋店写一句广告语"
								)}
								class="min-h-[400px] flex-1 p-4 md:min-h-[700px] lg:min-h-[700px]"
							/>
							<div class="flex items-center space-x-2">
								<Button>{copy("Submit", "提交")}</Button>
								<Button variant="secondary">
									<span class="sr-only">{copy("Show history", "查看历史记录")}</span>
									<RotateCCWIcon class="size-4" />
								</Button>
							</div>
						</div>
					</Tabs.Content>
					<Tabs.Content value="insert" class="mt-0 border-0 p-0">
						<div class="flex flex-col space-y-4">
							<div class="grid h-full grid-rows-2 gap-6 lg:grid-cols-2 lg:grid-rows-1">
								<Textarea
									placeholder={copy(
										"We're writing to [inset]. Congrats from OpenAI!",
										"我们写信是为了[在此插入]。OpenAI 向你表示祝贺！"
									)}
									class="h-full min-h-[300px] lg:min-h-[700px] xl:min-h-[700px]"
								/>
								<div class="rounded-md border bg-muted"></div>
							</div>
							<div class="flex items-center space-x-2">
								<Button>{copy("Submit", "提交")}</Button>
								<Button variant="secondary">
									<span class="sr-only">{copy("Show history", "查看历史记录")}</span>
									<RotateCCWIcon class="size-4" />
								</Button>
							</div>
						</div>
					</Tabs.Content>
					<Tabs.Content value="edit" class="mt-0 border-0 p-0">
						<div class="flex flex-col space-y-4">
							<div class="grid h-full gap-6 lg:grid-cols-2">
								<div class="flex flex-col space-y-4">
									<div class="flex flex-1 flex-col space-y-2">
										<Label for="input">{copy("Input", "输入")}</Label>
										<Textarea
											id="input"
											placeholder={copy("We is going to the market.", "我们昨天要去市场了。")}
											class="flex-1 lg:min-h-[580px]"
										/>
									</div>
									<div class="flex flex-col space-y-2">
										<Label for="instructions">{copy("Instructions", "指令")}</Label>
										<Textarea
											id="instructions"
											placeholder={copy("Fix the grammar.", "修正语法错误。")}
										/>
									</div>
								</div>
								<div
									class="mt-[21px] min-h-[400px] rounded-md border bg-muted lg:min-h-[700px]"
								></div>
							</div>
							<div class="flex items-center space-x-2">
								<Button>{copy("Submit", "提交")}</Button>
								<Button variant="secondary">
									<span class="sr-only">{copy("Show history", "查看历史记录")}</span>
									<RotateCCWIcon class="size-4" />
								</Button>
							</div>
						</div>
					</Tabs.Content>
				</div>
			</div>
		</div>
	</Tabs.Root>
</div>
