<script lang="ts">
	import { onMount } from "svelte";
	import { Button } from "@valar/svelte-ui/button";
	import { Toggle } from "@valar/svelte-ui/toggle";
	import { NativeSelect, NativeSelectOption } from "@valar/svelte-ui/native-select";
	import { RulerSlider } from "@valar/svelte-ui/ruler-slider";
	import {
		demo,
		reference,
		disabled,
		seed,
		options,
		initial,
		ready,
		external,
		log,
		toolbarProps,
		wheelProps,
		rulerProps,
		digitsProps,
	} from "../fixture";
	import { commands, labels } from "../selection";
	import SelectionToolbar from "./SelectionToolbar.svelte";
	import WheelPicker from "./WheelPicker.svelte";
	import NumberDisplay from "./NumberDisplay.svelte";
	let rolling = $state(false);
	let value = $state(seed);
	let center = $state(seed);
	onMount(() => {
		ready();
		return external((n) => (center = value = n));
	});
</script>

{#if reference}
	{#if demo === "toolbar"}
		<div class="actions">
			{#each commands as c, i (c)}<Toggle
					{disabled}
					aria-label={labels[i]}
					onPressedChange={(v) => log(c, v)}>{c[0].toUpperCase()}</Toggle
				>{/each}
		</div>
	{:else if demo === "wheel"}
		<NativeSelect
			aria-label="小时"
			disabled={disabled || !options.length}
			value={options[initial]?.value}
			onchange={(e) => log("change", e.currentTarget.value)}
			>{#each options as o (o.value)}<NativeSelectOption value={o.value} disabled={o.disabled}
					>{o.label}</NativeSelectOption
				>{/each}</NativeSelect
		>
	{:else}
		<RulerSlider {...rulerProps(center)} bind:value />
	{/if}
{:else if demo === "toolbar"}<SelectionToolbar {...toolbarProps} />
{:else if demo === "wheel"}<WheelPicker {...wheelProps} />
{:else}
	<Toggle bind:pressed={rolling} variant="outline">滚动显示</Toggle>
	<NumberDisplay {value} {rolling} {...digitsProps} />
	<div class="actions">
		{#each [-1, 1, 100] as n (n)}<Button variant="outline" onclick={() => (value += n)}
				>{n > 0 ? "+" : ""}{n}</Button
			>{/each}
	</div>
{/if}
