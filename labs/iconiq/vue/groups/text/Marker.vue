<script setup lang="ts">
import { computed } from "vue";
import { MARKER_SPECS, type MarkerVariant, nextUid, prefersReducedMotion } from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		variant?: MarkerVariant;
		color?: string;
		animate?: boolean;
		duration?: number;
		delay?: number;
	}>(),
	{
		variant: "wavy",
		animate: true,
		duration: 0.7,
		delay: 0,
	},
);

const uid = nextUid("vt-m");
const roughId = `vt-rough-${uid}`;
const softId = `vt-soft-${uid}`;

const spec = computed(() => MARKER_SPECS[props.variant]);
const inkColor = computed(() => props.color ?? spec.value.defaultColor);
const shouldAnimate = computed(() => props.animate && !prefersReducedMotion());
const wrapClass = computed(() =>
	props.variant === "circle" || props.variant === "bracket" || props.variant === "box"
		? `vt-marker vt-marker--${props.variant}`
		: "vt-marker",
);
</script>

<template>
	<svg aria-hidden="true" class="vt-marker-filters">
		<defs>
			<filter :id="roughId" x="-30%" y="-30%" width="160%" height="160%">
				<feTurbulence type="fractalNoise" :baseFrequency="0.045" :numOctaves="2" :seed="4" result="n" />
				<feDisplacementMap in="SourceGraphic" in2="n" :scale="2.6" xChannelSelector="R" yChannelSelector="G" />
			</filter>
			<filter :id="softId" x="-30%" y="-30%" width="160%" height="160%">
				<feTurbulence type="fractalNoise" :baseFrequency="0.035" :numOctaves="2" :seed="11" result="n2" />
				<feDisplacementMap in="SourceGraphic" in2="n2" :scale="1.5" xChannelSelector="R" yChannelSelector="G" />
			</filter>
		</defs>
	</svg>
	<span :class="wrapClass">
		<span v-if="spec.behindText" class="vt-marker-text"><slot /></span>
		<slot v-else />
		<span
			v-if="spec.kind === 'bar' || spec.kind === 'dots'"
			aria-hidden="true"
			:class="`vt-marker-deco vt-marker-deco--${variant}${shouldAnimate ? ' vt-marker-scale--anim' : ''}`"
			:style="{
				color: inkColor,
				'--vt-draw-dur': `${duration}s`,
				'--vt-draw-delay': `${delay}s`,
			}"
		/>
		<svg
			v-else-if="spec.kind === 'svg-fill' && spec.fillPath"
			aria-hidden="true"
			:class="`vt-marker-deco vt-marker-deco--${variant}${shouldAnimate ? ' vt-marker-scale--anim' : ''}`"
			preserveAspectRatio="none"
			:viewBox="spec.viewBox"
			:style="{
				color: inkColor,
				'--vt-draw-dur': `${duration * 1.1}s`,
				'--vt-draw-delay': `${delay}s`,
			}"
		>
			<path :d="spec.fillPath" fill="currentColor" :filter="`url(#${softId})`" />
		</svg>
		<svg
			v-else
			aria-hidden="true"
			:class="`vt-marker-deco vt-marker-deco--${variant}`"
			fill="none"
			preserveAspectRatio="none"
			:viewBox="spec.viewBox"
			:style="{ color: inkColor }"
		>
			<path
				v-for="(stroke, idx) in spec.strokes ?? []"
				:key="idx"
				:d="stroke.d"
				:pathLength="1"
				fill="none"
				stroke="currentColor"
				stroke-linecap="round"
				:stroke-linejoin="stroke.linejoin"
				:stroke-width="stroke.strokeWidth"
				:filter="`url(#${stroke.filterKind === 'rough' ? roughId : softId})`"
				:class="shouldAnimate ? 'vt-marker-path--anim' : undefined"
				:opacity="shouldAnimate ? undefined : stroke.opacity ?? 1"
				:style="
					shouldAnimate
						? {
								'--vt-draw-dur': `${duration}s`,
								'--vt-draw-delay': `${delay + (stroke.stagger ?? 0)}s`,
								'--vt-draw-opacity': String(stroke.opacity ?? 1),
							}
						: undefined
				"
			/>
		</svg>
	</span>
</template>
