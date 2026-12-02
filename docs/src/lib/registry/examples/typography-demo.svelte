<script lang="ts">
	let {
		title = "Taxing Laughter: The Joke Tax Chronicles",
		introduction = "Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne. One day, his advisors came to him with a problem: the kingdom was running out of money.",
		theKingsPlan = "The King's Plan",
		planStart = "The king thought long and hard, and finally came up with",
		aBrilliantPlan = "a brilliant plan",
		planEnd = ": he would tax the jokes in the kingdom.",
		quotation = '"After all," he said, "everyone enjoys a good joke, so it\'s only fair that they should pay for the privilege."',
		theJokeTax = "The Joke Tax",
		theKingsSubjectsWereNot = "The king's subjects were not amused. They grumbled and complained, but the king was firm:",
		count1stLevelOfPuns5 = "1st level of puns: 5 gold coins",
		count2ndLevelOfJokes10 = "2nd level of jokes: 10 gold coins",
		count3rdLevelOfOneLiners = "3rd level of one-liners : 20 gold coins",
		asAResultPeopleStopped = "As a result, people stopped telling jokes, and the kingdom fell into a gloom. But there was one person who refused to let the king's foolishness get him down: a court jester named Jokester.",
		jokestersRevolt = "Jokester's Revolt",
		jokesterBeganSneakingIntoThe = "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop Jokester.",
		andThenOneDayThe = "And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started laughing, they couldn't stop.",
		thePeoplesRebellion = "The People's Rebellion",
		thePeopleOfTheKingdom = "The people of the kingdom, feeling uplifted by the laughter, started to tell jokes and puns again, and soon the entire kingdom was in on the joke.",
		kingsTreasury = "King's Treasury",
		peoplesHappiness = "People's happiness",
		empty = "Empty",
		overflowing = "Overflowing",
		modest = "Modest",
		satisfied = "Satisfied",
		full = "Full",
		ecstatic = "Ecstatic",
		conclusion = "The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax. Jokester was declared a hero, and the kingdom lived happily ever after.",
		moral = "The moral of the story is: never underestimate the power of a good laugh and always be careful of bad ideas.",
	} = $props();
</script>

<div>
	<h1 class="scroll-m-20 text-2xl font-semibold tracking-tight text-balance">
		{title}
	</h1>
	<p class="text-[15px] leading-6 text-muted-foreground [&:not(:first-child)]:mt-4">
		{introduction}
	</p>
	<h2
		class="mt-8 scroll-m-20 border-b-[0.5px] border-border pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0"
	>
		{theKingsPlan}
	</h2>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{planStart}
		<a href="##" class="font-medium text-primary underline underline-offset-4">
			{aBrilliantPlan}
		</a>
		{planEnd}
	</p>
	<blockquote
		class="mt-4 border-s-2 border-border ps-4 text-[13px] leading-6 text-muted-foreground italic"
	>
		{quotation}
	</blockquote>
	<h3 class="mt-6 scroll-m-20 text-[15px] font-semibold tracking-tight">{theJokeTax}</h3>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{theKingsSubjectsWereNot}
	</p>
	<ul class="my-4 ms-5 list-disc text-[13px] leading-6 [&>li]:mt-1.5">
		<li>{count1stLevelOfPuns5}</li>
		<li>{count2ndLevelOfJokes10}</li>
		<li>{count3rdLevelOfOneLiners}</li>
	</ul>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{asAResultPeopleStopped}
	</p>
	<h3 class="mt-6 scroll-m-20 text-[15px] font-semibold tracking-tight">{jokestersRevolt}</h3>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{jokesterBeganSneakingIntoThe}
	</p>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{andThenOneDayThe}
	</p>
	<h3 class="mt-6 scroll-m-20 text-[15px] font-semibold tracking-tight">
		{thePeoplesRebellion}
	</h3>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{thePeopleOfTheKingdom}
	</p>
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
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{conclusion}
	</p>
	<p class="text-[13px] leading-6 [&:not(:first-child)]:mt-4">
		{moral}
	</p>
</div>
