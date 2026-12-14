<script lang="ts">
	import {
		Select as ValarSelect,
		SelectContent,
		SelectGroup,
		SelectGroupHeading,
		SelectItem,
		SelectTrigger,
		SelectValue,
	} from "@valar/svelte-ui/select";
	import { groupByKey, type SelectOptionItem } from "../../../groups/fields/data";

	let {
		options,
		value = $bindable(""),
		placeholder = "选择优先级或状态…",
		disabled = false,
		onChange,
	}: {
		options: SelectOptionItem[];
		value?: string;
		placeholder?: string;
		disabled?: boolean;
		onChange?: (value: string) => void;
	} = $props();

	const groups = $derived(groupByKey(options, (o) => o.group));
	const selected = $derived(options.find((o) => o.value === value));
</script>

<div class="vlf-stage">
	<div class="vlf-anchor">
		<ValarSelect
			type="single"
			bind:value
			{disabled}
			onValueChange={(next) => onChange?.(next)}
		>
			<SelectTrigger class="w-full" aria-label="选择优先级或状态">
				<SelectValue {placeholder}>
					{#if selected}
						<span class="vlf-option-row">
							{#if selected.badge}
								<span class="vlf-badge">{selected.badge}</span>
							{/if}
							<span>{selected.label}</span>
						</span>
					{:else}
						{placeholder}
					{/if}
				</SelectValue>
			</SelectTrigger>
			<SelectContent>
				{#if groups.length === 0}
					<div class="vlf-empty">暂无可选项</div>
				{:else}
					{#each groups as grp (grp.group ?? "default")}
						<SelectGroup>
							{#if grp.group}
								<SelectGroupHeading>{grp.group}</SelectGroupHeading>
							{/if}
							{#each grp.items as opt (opt.value)}
								<SelectItem value={opt.value} label={opt.value}>
									<span class="vlf-option-row">
										{#if opt.badge}
											<span class="vlf-badge">{opt.badge}</span>
										{/if}
										<span>{opt.label}</span>
									</span>
								</SelectItem>
							{/each}
						</SelectGroup>
					{/each}
				{/if}
			</SelectContent>
		</ValarSelect>
	</div>
</div>
