<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Spinner } from "@valar/vue-ui/spinner";
</script>

<template>
	<section
		aria-label="Spinner examples"
		class="grid w-full max-w-sm justify-items-start gap-4 p-6 text-sm"
	>
		<div
			class="inline-flex items-center gap-2 rounded-lg border-[0.5px] border-border px-3 py-2"
			role="status"
		>
			<Spinner aria-hidden="true" />
			<span>Loading recent activity</span>
		</div>
		<div aria-hidden="true" class="flex items-center gap-4">
			<span class="flex gap-1">
				<span
					v-for="i in 3"
					:key="i"
					class="size-1 rounded-full bg-current motion-safe:animate-bounce"
					:style="{ animationDelay: `${(i - 1) * 120}ms` }"
				/>
			</span>
			<span class="grid grid-cols-5 gap-px">
				<span
					v-for="(_, i) in 25"
					:key="i"
					class="size-[3px] rounded-full bg-current motion-safe:animate-pulse"
					:style="{ animationDelay: `${(Math.floor(i / 5) + (i % 5)) * -160}ms` }"
				/>
			</span>
		</div>
		<Button size="sm" aria-busy="true" disabled>
			<Spinner aria-hidden="true" class="size-3" />
			Saving changes…
		</Button>
	</section>
</template>
