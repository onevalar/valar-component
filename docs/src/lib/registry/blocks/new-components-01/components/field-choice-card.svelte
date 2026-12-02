<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	let computeEnvironment = $state("kubernetes");
</script>

<div class="w-full max-w-md">
	<Field.Group>
		<Field.Set>
			<Field.Label for="compute-environment-p8w"
				>{chinese ? "计算环境" : "Compute Environment"}</Field.Label
			>
			<Field.Description
				>{chinese
					? "为集群选择计算环境。"
					: "Select the compute environment for your cluster."}</Field.Description
			>
			<RadioGroup.Root bind:value={computeEnvironment}>
				<Field.Label for="kubernetes-r2h">
					<Field.Field orientation="horizontal">
						<Field.Content>
							<Field.Title>Kubernetes</Field.Title>
							<Field.Description
								>{chinese
									? "在 Kubernetes 集群上运行 GPU 任务。"
									: "Run GPU workloads on a K8s configured cluster."}</Field.Description
							>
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
									? "在虚拟机集群上运行 GPU 任务。"
									: "Access a VM configured cluster to run GPU workloads."}
							</Field.Description>
						</Field.Content>
						<RadioGroup.Item value="vm" id="vm-z4k" />
					</Field.Field>
				</Field.Label>
			</RadioGroup.Root>
		</Field.Set>
	</Field.Group>
</div>
