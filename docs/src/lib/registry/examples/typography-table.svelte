<script lang="ts">
	let {
		kingsTreasury = "King's Treasury",
		peoplesHappiness = "People's happiness",
		empty = "Empty",
		overflowing = "Overflowing",
		modest = "Modest",
		satisfied = "Satisfied",
		full = "Full",
		ecstatic = "Ecstatic",
	} = $props();
</script>

<div class="my-4 w-full overflow-hidden rounded-[8px] border-[0.5px] border-border">
	<table class="w-full text-[13px]">
		<thead>
			<tr class="border-b-[0.5px] border-border bg-muted/40">
				<th
					class="px-3 py-2 text-start font-medium text-muted-foreground [&[align=center]]:text-center [&[align=right]]:text-end"
				>
					{kingsTreasury}
				</th>
				<th
					class="px-3 py-2 text-start font-medium text-muted-foreground [&[align=center]]:text-center [&[align=right]]:text-end"
				>
					{peoplesHappiness}
				</th>
			</tr>
		</thead>
		<tbody>
			<tr class="border-b-[0.5px] border-border last:border-b-0 even:bg-muted/25">
				<td class="px-3 py-2 text-start [&[align=center]]:text-center [&[align=right]]:text-end">
					{empty}
				</td>
				<td class="px-3 py-2 text-start [&[align=center]]:text-center [&[align=right]]:text-end">
					{overflowing}
				</td>
			</tr>
			<tr class="border-b-[0.5px] border-border last:border-b-0 even:bg-muted/25">
				<td class="px-3 py-2 text-start [&[align=center]]:text-center [&[align=right]]:text-end">
					{modest}
				</td>
				<td class="px-3 py-2 text-start [&[align=center]]:text-center [&[align=right]]:text-end">
					{satisfied}
				</td>
			</tr>
			<tr class="border-b-[0.5px] border-border last:border-b-0 even:bg-muted/25">
				<td class="px-3 py-2 text-start [&[align=center]]:text-center [&[align=right]]:text-end">
					{full}
				</td>
				<td class="px-3 py-2 text-start [&[align=center]]:text-center [&[align=right]]:text-end">
					{ecstatic}
				</td>
			</tr>
		</tbody>
	</table>
</div>
