<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import MinusIcon from "@tabler/icons-svelte/icons/minus";
	import PlusIcon from "@tabler/icons-svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	const accents = $derived([
		{
			name: chinese ? "强调色 1" : "Accent 1",
			value: "chart-2",
		},
		{
			name: chinese ? "强调色 2" : "Accent 2",
			value: "chart-3",
		},
		{
			name: chinese ? "强调色 3" : "Accent 3",
			value: "chart-4",
		},
		{
			name: chinese ? "强调色 4" : "Accent 4",
			value: "chart-5",
		},
	]);
</script>

<Field.Set>
	<Field.Group>
		<Field.Set>
			<Field.Legend>{chinese ? "计算环境" : "Compute Environment"}</Field.Legend>
			<Field.Description
				>{chinese
					? "为集群选择计算环境。"
					: "Select the compute environment for your cluster."}</Field.Description
			>
			<RadioGroup.Root value="kubernetes">
				<Field.Label for="kubernetes-r2h">
					<Field.Field orientation="horizontal">
						<Field.Content>
							<Field.Title>Kubernetes</Field.Title>
							<Field.Description>
								{chinese
									? "在 Kubernetes 集群上运行 GPU 任务。这是默认选项。"
									: "Run GPU workloads on a K8s configured cluster. This is the default."}
							</Field.Description>
						</Field.Content>
						<RadioGroup.Item value="kubernetes" id="kubernetes-r2h" />
					</Field.Field>
				</Field.Label>
				<Field.Label for="vm-z4k">
					<Field.Field orientation="horizontal">
						<Field.Content>
							<Field.Title>{chinese ? "虚拟机" : "Virtual Machine"}</Field.Title>
							<Field.Description>
								{chinese
									? "在虚拟机集群上运行任务（即将推出）。"
									: "Access a VM configured cluster to run workloads. (Coming soon)"}
							</Field.Description>
						</Field.Content>
						<RadioGroup.Item value="vm" id="vm-z4k" />
					</Field.Field>
				</Field.Label>
			</RadioGroup.Root>
		</Field.Set>
		<Field.Separator />
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Title>{chinese ? "强调色" : "Accent"}</Field.Title>
				<Field.Description
					>{chinese ? "选择要使用的强调色。" : "Select the accent color to use."}</Field.Description
				>
			</Field.Content>
			<Field.Set aria-label={chinese ? "强调色" : "Accent"}>
				<RadioGroup.Root class="flex flex-wrap gap-2" value="chart-2">
					{#each accents as accent (accent.value)}
						<Label
							for={accent.value}
							data-theme={accent.value}
							class="flex size-6 items-center justify-center rounded-full data-[theme=chart-2]:bg-chart-2 data-[theme=chart-3]:bg-chart-3 data-[theme=chart-4]:bg-chart-4 data-[theme=chart-5]:bg-chart-5"
						>
							<RadioGroup.Item
								id={accent.value}
								value={accent.value}
								aria-label={accent.name}
								class="peer sr-only"
							/>
							<CheckIcon
								class="hidden size-4 stroke-primary-foreground peer-data-[state=checked]:block dark:stroke-foreground"
							/>
						</Label>
					{/each}
				</RadioGroup.Root>
			</Field.Set>
		</Field.Field>
		<Field.Separator />
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="number-of-gpus-f6l">{chinese ? "GPU 数量" : "Number of GPUs"}</Field.Label
				>
				<Field.Description
					>{chinese ? "你可以稍后继续添加。" : "You can add more later."}</Field.Description
				>
			</Field.Content>
			<ButtonGroup.Root>
				<Input
					id="number-of-gpus-f6l"
					placeholder="8"
					size={3}
					class="w-14! font-mono"
					maxlength={3}
				/>
				<Button
					aria-label={chinese ? "减少" : "Decrease"}
					variant="outline"
					size="icon-sm"
					type="button"
				>
					<MinusIcon />
				</Button>
				<Button
					aria-label={chinese ? "增加" : "Increase"}
					variant="outline"
					size="icon-sm"
					type="button"
				>
					<PlusIcon />
				</Button>
			</ButtonGroup.Root>
		</Field.Field>
		<Field.Separator />
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="tinting">{chinese ? "壁纸着色" : "Wallpaper Tinting"}</Field.Label>
				<Field.Description
					>{chinese ? "允许调整壁纸色调。" : "Allow the wallpaper to be tinted."}</Field.Description
				>
			</Field.Content>
			<Switch id="tinting" checked />
		</Field.Field>
	</Field.Group>
</Field.Set>
