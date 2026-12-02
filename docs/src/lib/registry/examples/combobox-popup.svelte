<script lang="ts">
	import { Combobox } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		chooseACountry: "Choose a country",
		findACountry: "Find a country…",
		noMatchingCountries: "No matching countries.",
		setCountry: "+ Set country",
		selectCountry: "Select country",
		argentina: "Argentina",
		southAmerica: "South America",
		australia: "Australia",
		oceania: "Oceania",
		brazil: "Brazil",
		canada: "Canada",
		northAmerica: "North America",
		china: "China",
		asia: "Asia",
		colombia: "Colombia",
		egypt: "Egypt",
		africa: "Africa",
		france: "France",
		europe: "Europe",
		germany: "Germany",
		italy: "Italy",
		japan: "Japan",
		kenya: "Kenya",
		mexico: "Mexico",
		newZealand: "New Zealand",
		nigeria: "Nigeria",
		southAfrica: "South Africa",
		southKorea: "South Korea",
		unitedKingdom: "United Kingdom",
		unitedStates: "United States",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const countries = $derived([
		{ code: "", value: "", continent: "", label: copy.selectCountry },
		{ code: "ar", value: "argentina", label: copy.argentina, continent: copy.southAmerica },
		{ code: "au", value: "australia", label: copy.australia, continent: copy.oceania },
		{ code: "br", value: "brazil", label: copy.brazil, continent: copy.southAmerica },
		{ code: "ca", value: "canada", label: copy.canada, continent: copy.northAmerica },
		{ code: "cn", value: "china", label: copy.china, continent: copy.asia },
		{ code: "co", value: "colombia", label: copy.colombia, continent: copy.southAmerica },
		{ code: "eg", value: "egypt", label: copy.egypt, continent: copy.africa },
		{ code: "fr", value: "france", label: copy.france, continent: copy.europe },
		{ code: "de", value: "germany", label: copy.germany, continent: copy.europe },
		{ code: "it", value: "italy", label: copy.italy, continent: copy.europe },
		{ code: "jp", value: "japan", label: copy.japan, continent: copy.asia },
		{ code: "ke", value: "kenya", label: copy.kenya, continent: copy.africa },
		{ code: "mx", value: "mexico", label: copy.mexico, continent: copy.northAmerica },
		{ code: "nz", value: "new-zealand", label: copy.newZealand, continent: copy.oceania },
		{ code: "ng", value: "nigeria", label: copy.nigeria, continent: copy.africa },
		{ code: "za", value: "south-africa", label: copy.southAfrica, continent: copy.africa },
		{ code: "kr", value: "south-korea", label: copy.southKorea, continent: copy.asia },
		{ code: "gb", value: "united-kingdom", label: copy.unitedKingdom, continent: copy.europe },
		{ code: "us", value: "united-states", label: copy.unitedStates, continent: copy.northAmerica },
	]);

	const options = $derived(
		countries
			.filter((country) => country.code !== "")
			.map((country) => ({ id: country.value, label: country.label, keywords: [country.code] }))
	);
	let value = $state<readonly string[]>([]);
	const country = $derived(countries.find((country) => country.value === value[0]));
</script>

<Combobox
	label={copy.chooseACountry}
	placeholder={copy.findACountry}
	empty={copy.noMatchingCountries}
	{options}
	bind:value
	side="right"
	contentClass="w-64"
>
	{#snippet children()}
		<span>{country?.label ?? copy.setCountry}</span>
	{/snippet}
</Combobox>
