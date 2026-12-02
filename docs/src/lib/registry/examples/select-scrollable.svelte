<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		timeZone = "Time zone",
		selectATimezone = "Select a timezone",
		timeZones = "Time zones",
		northAmerica = "North America",
		easternStandardTime = "Eastern Standard Time",
		centralStandardTime = "Central Standard Time",
		mountainStandardTime = "Mountain Standard Time",
		pacificStandardTime = "Pacific Standard Time",
		alaskaStandardTime = "Alaska Standard Time",
		hawaiiStandardTime = "Hawaii Standard Time",
		europeAfrica = "Europe & Africa",
		greenwichMeanTime = "Greenwich Mean Time",
		centralEuropeanTime = "Central European Time",
		easternEuropeanTime = "Eastern European Time",
		westernEuropeanSummerTime = "Western European Summer Time",
		centralAfricaTime = "Central Africa Time",
		eastAfricaTime = "East Africa Time",
		asia = "Asia",
		moscowTime = "Moscow Time",
		indiaStandardTime = "India Standard Time",
		chinaStandardTime = "China Standard Time",
		japanStandardTime = "Japan Standard Time",
		koreaStandardTime = "Korea Standard Time",
		indonesiaCentralStandardTime = "Indonesia Central Standard Time",
		australiaPacific = "Australia & Pacific",
		australianWesternStandardTime = "Australian Western Standard Time",
		australianCentralStandardTime = "Australian Central Standard Time",
		australianEasternStandardTime = "Australian Eastern Standard Time",
		newZealandStandardTime = "New Zealand Standard Time",
		fijiTime = "Fiji Time",
		southAmerica = "South America",
		argentinaTime = "Argentina Time",
		boliviaTime = "Bolivia Time",
		brasiliaTime = "Brasilia Time",
		chileStandardTime = "Chile Standard Time",
	} = $props();

	const timezones = $derived([
		{
			label: northAmerica,
			options: [
				{ value: "est", label: easternStandardTime },
				{ value: "cst", label: centralStandardTime },
				{ value: "mst", label: mountainStandardTime },
				{ value: "pst", label: pacificStandardTime },
				{ value: "akst", label: alaskaStandardTime },
				{ value: "hst", label: hawaiiStandardTime },
			],
		},
		{
			label: europeAfrica,
			options: [
				{ value: "gmt", label: greenwichMeanTime },
				{ value: "cet", label: centralEuropeanTime },
				{ value: "eet", label: easternEuropeanTime },
				{ value: "west", label: westernEuropeanSummerTime },
				{ value: "cat", label: centralAfricaTime },
				{ value: "eat", label: eastAfricaTime },
			],
		},
		{
			label: asia,
			options: [
				{ value: "msk", label: moscowTime },
				{ value: "ist", label: indiaStandardTime },
				{ value: "cst_china", label: chinaStandardTime },
				{ value: "jst", label: japanStandardTime },
				{ value: "kst", label: koreaStandardTime },
				{ value: "ist_indonesia", label: indonesiaCentralStandardTime },
			],
		},
		{
			label: australiaPacific,
			options: [
				{ value: "awst", label: australianWesternStandardTime },
				{ value: "acst", label: australianCentralStandardTime },
				{ value: "aest", label: australianEasternStandardTime },
				{ value: "nzst", label: newZealandStandardTime },
				{ value: "fjt", label: fijiTime },
			],
		},
		{
			label: southAmerica,
			options: [
				{ value: "art", label: argentinaTime },
				{ value: "bot", label: boliviaTime },
				{ value: "brt", label: brasiliaTime },
				{ value: "clt", label: chileStandardTime },
			],
		},
	]);

	const items = $derived(timezones.flatMap((group) => group.options));
</script>

<Select.Root type="single" {items}>
	<Select.Trigger class="w-full max-w-64" aria-label={timeZone}>
		<Select.Value placeholder={selectATimezone} />
	</Select.Trigger>
	<Select.Content aria-label={timeZones}>
		{#each timezones as group (group.label)}
			<Select.Group>
				<Select.GroupHeading>{group.label}</Select.GroupHeading>
				{#each group.options as option (option.value)}
					<Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
				{/each}
			</Select.Group>
		{/each}
	</Select.Content>
</Select.Root>
