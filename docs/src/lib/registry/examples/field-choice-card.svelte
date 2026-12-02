<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";

	const defaultCopy = {
		computeEnvironment: "Compute Environment",
		selectTheComputeEnvironmentForYour: "Select the compute environment for your cluster.",
		runGpuWorkloadsOnAK8s: "Run GPU workloads on a K8s cluster.",
		virtualMachine: "Virtual Machine",
		accessAClusterToRunGpu: "Access a cluster to run GPU workloads.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let computeEnvironment = $state("kubernetes");
</script>

<Field.Group class="w-full max-w-xs">
	<Field.Set>
		<Field.Legend variant="label">{copy.computeEnvironment}</Field.Legend>
		<Field.Description>{copy.selectTheComputeEnvironmentForYour}</Field.Description>
		<RadioGroup.Root bind:value={computeEnvironment}>
			<Field.Label for="kubernetes-r2h">
				<Field.Field orientation="horizontal">
					<Field.Content>
						<Field.Title>Kubernetes</Field.Title>
						<Field.Description>{copy.runGpuWorkloadsOnAK8s}</Field.Description>
					</Field.Content>
					<RadioGroup.Item value="kubernetes" id="kubernetes-r2h" />
				</Field.Field>
			</Field.Label>
			<Field.Label for="vm-z4k">
				<Field.Field orientation="horizontal">
					<Field.Content>
						<Field.Title>{copy.virtualMachine}</Field.Title>
						<Field.Description>{copy.accessAClusterToRunGpu}</Field.Description>
					</Field.Content>
					<RadioGroup.Item value="vm" id="vm-z4k" />
				</Field.Field>
			</Field.Label>
		</RadioGroup.Root>
	</Field.Set>
</Field.Group>
