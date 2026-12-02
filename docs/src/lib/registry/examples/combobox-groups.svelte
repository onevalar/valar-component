<script lang="ts">
	import { Combobox } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		selectATimezone: "Select a timezone",
		searchTimezones: "Search timezones…",
		noMatchingTimezones: "No matching timezones.",
		americas: "Americas",
		gmt5NewYork: "(GMT-5) New York",
		gmt8LosAngeles: "(GMT-8) Los Angeles",
		gmt6Chicago: "(GMT-6) Chicago",
		gmt5Toronto: "(GMT-5) Toronto",
		gmt8Vancouver: "(GMT-8) Vancouver",
		gmt3SOPaulo: "(GMT-3) São Paulo",
		europe: "Europe",
		gmt0London: "(GMT+0) London",
		gmt1Paris: "(GMT+1) Paris",
		gmt1Berlin: "(GMT+1) Berlin",
		gmt1Rome: "(GMT+1) Rome",
		gmt1Madrid: "(GMT+1) Madrid",
		gmt1Amsterdam: "(GMT+1) Amsterdam",
		asiaPacific: "Asia/Pacific",
		gmt9Tokyo: "(GMT+9) Tokyo",
		gmt8Shanghai: "(GMT+8) Shanghai",
		gmt8Singapore: "(GMT+8) Singapore",
		gmt4Dubai: "(GMT+4) Dubai",
		gmt11Sydney: "(GMT+11) Sydney",
		gmt9Seoul: "(GMT+9) Seoul",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const timezones = $derived([
		{
			label: copy.americas,
			items: [
				{ id: "(GMT-5) New York", label: copy.gmt5NewYork },
				{ id: "(GMT-8) Los Angeles", label: copy.gmt8LosAngeles },
				{ id: "(GMT-6) Chicago", label: copy.gmt6Chicago },
				{ id: "(GMT-5) Toronto", label: copy.gmt5Toronto },
				{ id: "(GMT-8) Vancouver", label: copy.gmt8Vancouver },
				{ id: "(GMT-3) São Paulo", label: copy.gmt3SOPaulo },
			],
		},
		{
			label: copy.europe,
			items: [
				{ id: "(GMT+0) London", label: copy.gmt0London },
				{ id: "(GMT+1) Paris", label: copy.gmt1Paris },
				{ id: "(GMT+1) Berlin", label: copy.gmt1Berlin },
				{ id: "(GMT+1) Rome", label: copy.gmt1Rome },
				{ id: "(GMT+1) Madrid", label: copy.gmt1Madrid },
				{ id: "(GMT+1) Amsterdam", label: copy.gmt1Amsterdam },
			],
		},
		{
			label: copy.asiaPacific,
			items: [
				{ id: "(GMT+9) Tokyo", label: copy.gmt9Tokyo },
				{ id: "(GMT+8) Shanghai", label: copy.gmt8Shanghai },
				{ id: "(GMT+8) Singapore", label: copy.gmt8Singapore },
				{ id: "(GMT+4) Dubai", label: copy.gmt4Dubai },
				{ id: "(GMT+11) Sydney", label: copy.gmt11Sydney },
				{ id: "(GMT+9) Seoul", label: copy.gmt9Seoul },
			],
		},
	]);

	const options = $derived(
		timezones.flatMap((group) => group.items.map((item) => ({ ...item, group: group.label })))
	);
</script>

<Combobox
	label={copy.selectATimezone}
	placeholder={copy.searchTimezones}
	empty={copy.noMatchingTimezones}
	{options}
	contentClass="w-60"
/>
