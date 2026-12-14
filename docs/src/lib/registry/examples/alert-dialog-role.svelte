<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert-dialog/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false } = $props();
	const groups = $derived(chinese ? ["成员", "管理"] : ["Members", "Management"]);
	const roles = $derived(
		(chinese ? ["访客", "编辑者", "管理员"] : ["Viewer", "Editor", "Admin"]).map((label, i) => ({
			value: String(i),
			label,
		}))
	);
	let saved = $state("0");
	let draft = $state("0");
	let reset = $state(0);
	let open = $state(false);
</script>

<div class="grid gap-3 text-sm">
	<p role="status">{chinese ? "当前角色" : "Current role"} <Badge>{roles[+saved].label}</Badge></p>
	{#key reset}
		<Select.Root type="single" items={roles} bind:value={draft}>
			<Select.Trigger class="w-48" aria-label={chinese ? "新角色" : "New role"}>
				<Select.Value />
			</Select.Trigger>
			<Select.Content>
				{#each groups as group, i (group)}
					<Select.Group>
						<Select.GroupHeading>{group}</Select.GroupHeading>
						{#each roles.slice(i * 2, i * 2 + 2) as role (role.value)}
							<Select.Item {...role}><Badge variant="secondary">{role.label}</Badge></Select.Item>
						{/each}
					</Select.Group>
				{/each}
			</Select.Content>
		</Select.Root>
	{/key}
	<Alert.Root
		bind:open
		onOpenChange={(next) => {
			if (!next && draft !== saved) {
				draft = saved;
				reset++;
			}
		}}
	>
		<Alert.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline">{chinese ? "复核角色" : "Review role"}</Button>
			{/snippet}
		</Alert.Trigger>
		<Alert.Content focusCancel appearance="confirmation">
			<Alert.Header>
				<Alert.Title>{chinese ? "确认角色" : "Confirm role"}</Alert.Title>
				<Alert.Description>{roles[+saved].label} → {roles[+draft].label}</Alert.Description>
			</Alert.Header>
			<Alert.Footer>
				<Alert.Cancel>{chinese ? "取消" : "Cancel"}</Alert.Cancel>
				<Alert.Action
					disabled={draft === saved}
					onclick={() => {
						saved = draft;
						open = false;
					}}>{chinese ? "应用" : "Apply"}</Alert.Action
				>
			</Alert.Footer>
		</Alert.Content>
	</Alert.Root>
</div>
