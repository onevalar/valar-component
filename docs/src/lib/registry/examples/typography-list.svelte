<script lang="ts">
	let {
		count1stLevelOfPuns5 = "1st level of puns: 5 gold coins",
		count2ndLevelOfJokes10 = "2nd level of jokes: 10 gold coins",
		count3rdLevelOfOneLiners = "3rd level of one-liners : 20 gold coins",
	} = $props();
</script>

<ul class="my-4 ms-5 list-disc text-[13px] leading-6 [&>li]:mt-1.5">
	<li>{count1stLevelOfPuns5}</li>
	<li>{count2ndLevelOfJokes10}</li>
	<li>{count3rdLevelOfOneLiners}</li>
</ul>
