<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let {
		projectDescription = "Project description",
		teamMembersCanViewThis = "Team members can view this description.",
	} = $props();

	const id = $props.id();
</script>

<Field.Field>
	<Field.Label for={id}>{projectDescription}</Field.Label>
	<Textarea {id} readonly value={teamMembersCanViewThis} />
</Field.Field>
