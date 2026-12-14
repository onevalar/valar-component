<script lang="ts">
	import { Toggle } from "@valar/svelte-ui/toggle";
	import ActionIcon from "./ActionIcon.svelte";

	let {
		pressed,
		onPressedChange,
		size = "md",
		disabled = false,
		ariaLabel = "切换浅色与深色",
	}: {
		pressed: boolean;
		onPressedChange: (next: boolean) => void;
		size?: "sm" | "md" | "lg";
		disabled?: boolean;
		ariaLabel?: string;
	} = $props();
</script>

<Toggle
	variant="default"
	size="default"
	class="act-theme-track"
	data-theme-size={size}
	aria-label={ariaLabel}
	{pressed}
	{disabled}
	onPressedChange={(next) => {
		if (!disabled) onPressedChange(next);
	}}
>
	<span class="act-theme-knob" aria-hidden="true">
		<span class="act-theme-icon" data-shown={!pressed ? "true" : "false"}>
			<ActionIcon name="sun" />
		</span>
		<span class="act-theme-icon" data-shown={pressed ? "true" : "false"}>
			<ActionIcon name="moon" />
		</span>
	</span>
</Toggle>
