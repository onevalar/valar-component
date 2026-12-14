<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import {
	extractDomain,
	isLikelyDefaultFavicon,
	resolveFaviconCandidates,
} from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		website: string;
		label?: string;
		faviconUrl?: string;
		candidates?: readonly string[];
		faviconSize?: 16 | 32 | 64 | 128;
		resolveRemote?: boolean;
		size?: "sm" | "md" | "lg";
	}>(),
	{
		size: "md",
		faviconSize: 64,
		resolveRemote: false,
	},
);

const emit = defineEmits<{
	load: [url: string];
	error: [];
}>();

const domain = computed(() => extractDomain(props.website));
const candidateList = computed(() =>
	resolveFaviconCandidates({
		domain: domain.value,
		faviconUrl: props.faviconUrl,
		candidates: props.candidates,
		resolveRemote: props.resolveRemote,
		faviconSize: props.faviconSize,
	}),
);
const candidatesKey = computed(() => candidateList.value.join("\0"));
const iconPx = computed(() => (props.size === "sm" ? 14 : props.size === "lg" ? 18 : 16));
const accessibleLabel = computed(() => props.label ?? domain.value ?? props.website);

const status = ref<"idle" | "loading" | "success" | "error">("idle");
const candidateIndex = ref(0);
const displayUrl = ref<string | null>(null);
const imgEl = ref<HTMLImageElement | null>(null);
let generation = 0;

const probeUrl = computed(() => candidateList.value[candidateIndex.value] ?? null);
const isLoading = computed(() => status.value === "loading" && Boolean(probeUrl.value));
const isSuccess = computed(() => status.value === "success" && Boolean(displayUrl.value));
const imageSrc = computed(() => (isSuccess.value ? displayUrl.value : probeUrl.value));

function checkComplete(gen: number) {
	void nextTick(() => {
		if (gen !== generation || !isLoading.value || !probeUrl.value) return;
		const img = imgEl.value;
		if (!img || !img.complete) return;
		if (img.naturalWidth > 0) handleSuccess(img, probeUrl.value, gen);
		else handleFailure(gen);
	});
}

function handleFailure(gen: number) {
	if (gen !== generation || status.value !== "loading") return;
	const nextIdx = candidateIndex.value + 1;
	if (nextIdx < candidateList.value.length) {
		candidateIndex.value = nextIdx;
		checkComplete(gen);
		return;
	}
	displayUrl.value = null;
	status.value = "error";
	emit("error");
}

function handleSuccess(img: HTMLImageElement, url: string, gen: number) {
	if (gen !== generation || status.value !== "loading") return;
	if (!props.faviconUrl?.trim() && isLikelyDefaultFavicon(url, img)) {
		handleFailure(gen);
		return;
	}
	displayUrl.value = url;
	status.value = "success";
	emit("load", url);
}

watch(
	[candidatesKey, () => props.website],
	() => {
		generation += 1;
		const gen = generation;
		candidateIndex.value = 0;
		displayUrl.value = null;
		if (candidateList.value.length > 0) {
			status.value = "loading";
			checkComplete(gen);
		} else {
			status.value = props.website.trim() ? "error" : "idle";
		}
	},
	{ immediate: true },
);

function onLoad(e: Event) {
	if (!isLoading.value || !imageSrc.value) return;
	handleSuccess(e.currentTarget as HTMLImageElement, imageSrc.value, generation);
}

function onError() {
	if (!isLoading.value) return;
	handleFailure(generation);
}
</script>

<template>
	<span class="vs-favicon" :data-size="size" :aria-busy="isLoading || undefined">
		<span class="vs-favicon-ring" aria-hidden="true" :data-favicon-status="status">
			<template v-if="(isLoading || isSuccess) && imageSrc">
				<img
					ref="imgEl"
					:key="`${candidatesKey}:${candidateIndex}`"
					class="vs-favicon-img"
					:src="imageSrc"
					alt=""
					:width="iconPx"
					:height="iconPx"
					referrerpolicy="no-referrer"
					:style="{ opacity: isSuccess ? 1 : 0 }"
					@load="onLoad"
					@error="onError"
				/>
				<span v-if="isLoading" aria-hidden="true" class="vs-favicon-loading" />
			</template>
			<svg v-else aria-hidden="true" :width="iconPx" :height="iconPx" viewBox="0 0 24 24" fill="none">
				<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" />
				<path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" stroke="currentColor" stroke-width="1.6" />
			</svg>
		</span>
		<span v-if="label" class="vs-favicon-label">{{ label }}</span>
		<span v-else class="vs-sr-only">{{ accessibleLabel }}</span>
	</span>
</template>
