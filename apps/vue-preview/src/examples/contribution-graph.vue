<script setup lang="ts">
import { ContributionGraph } from "@valar/vue-ui/contribution-graph";
import { ref } from "vue";
const result = ref("");
const locale = new URLSearchParams(location.search).get("lang") ?? "en";
</script>
<template>
	<div class="w-full max-w-sm text-sm">
		<ContributionGraph
			:locale="locale"
			:data="[
				{ date: '2024-02-28', count: 3, level: 2 },
				{ date: '2024-03-31', count: 8, level: 4 },
			]"
			@select="(value) => (result = value.date)"
		/><output>{{ result }}</output>
	</div>
</template>
