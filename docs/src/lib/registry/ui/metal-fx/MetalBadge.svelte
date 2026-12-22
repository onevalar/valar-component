<script lang="ts">
  import MetalFx from './MetalFx.svelte';
  import { METAL_BADGE_DEFAULTS as defaults, shadowFor } from './badge.js';
  import type { MaskFn } from './engine/renderer/core.js';
  import type { MetalBadgeProps } from './types.js';

  let {
    children = 'New', strength = 1, theme, scale = 1, reflectionTargets,
    metalOpacity = defaults.metalOpacity, shaderScale = defaults.shaderScale,
    core = defaults.core, gradient = defaults.gradient, glow = defaults.glow, textColor = '#323232',
  }: MetalBadgeProps = $props();

  const radius = $derived(55.556 * scale);
  const mask: MaskFn = (ctx, w, h, dpr) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 55.556 * dpr);
    ctx.fill();
  };
</script>

<MetalFx {theme} strength={strength * metalOpacity} {shaderScale} {mask} glowMode="ring"
  {reflectionTargets} borderRadius={radius} style="background:#fff;border-radius:{radius}px">
  <div style="position:relative;width:{45 * scale}px;height:{25 * scale}px;border-radius:{radius}px">
    <div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;border-radius:inherit"
      style:background={`radial-gradient(ellipse ${core.size}% ${core.size}% at 50% 50%, rgba(255,255,255,1) ${core.r}%, rgba(255,255,255,0) ${Math.min(100, core.r + core.blur)}%)`}
      style:opacity={core.a}></div>
    <div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;border-radius:inherit"
      style:background={`linear-gradient(to bottom, rgba(255,255,255,${gradient}), rgba(255,255,255,0))`}
      style:box-shadow={shadowFor(scale, glow)}></div>
    <span style="position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;
      width:100%;height:100%;padding-inline:{(45 - 26.667) * scale / 2}px;
      font:600 {12.222 * scale}px/1.4 Inter, sans-serif;letter-spacing:0;white-space:nowrap"
      style:color={textColor} aria-label={typeof children === 'string' ? children : undefined}>
      {#if typeof children === 'string'}{children}{:else}{@render children()}{/if}
    </span>
  </div>
</MetalFx>
