<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@valar/vue-ui/avatar";
import { getAvatarInitials } from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		src?: string;
		alt?: string;
		name?: string;
		fallback?: string;
		size?: "sm" | "default" | "lg";
		tooltip?: string;
		badge?: "online" | "offline" | "busy" | "away";
		badgeLabel?: string;
	}>(),
	{ size: "default" },
);

const tipOpen = ref(false);
const uid = useId();
const initials = computed(() => getAvatarInitials(props.fallback, props.name, props.alt));
const hasTip = computed(() => Boolean(props.tooltip?.trim()));
</script>

<template>
	<span class="vs-avatar-wrap">
		<Avatar
			class="vs-avatar"
			:size="size"
			role="group"
			:tabindex="hasTip ? 0 : undefined"
			:aria-label="hasTip ? tooltip : name ?? alt"
			:aria-describedby="hasTip && tipOpen ? `${uid}-tip` : undefined"
			@pointerenter="hasTip && (tipOpen = true)"
			@pointerleave="tipOpen = false"
			@focus="hasTip && (tipOpen = true)"
			@blur="tipOpen = false"
			@keydown.escape="tipOpen = false"
		>
			<AvatarImage v-if="src" :src="src" :alt="alt ?? name ?? 'Avatar'" />
			<AvatarFallback :aria-hidden="hasTip ? 'true' : undefined">{{ initials }}</AvatarFallback>
			<AvatarBadge
				v-if="badge"
				class="vs-avatar-badge"
				:data-variant="badge"
				role="img"
				:aria-label="badgeLabel ?? badge"
			/>
		</Avatar>
		<span v-if="hasTip && tipOpen" class="vs-avatar-tooltip" role="tooltip" :id="`${uid}-tip`">
			{{ tooltip }}
		</span>
	</span>
</template>
