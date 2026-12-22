<script lang="ts">
  import MetalFx from './MetalFx.svelte';
  import { METAL_TEXT_DEFAULTS as defaults, drawInnerShadow } from './text.js';
  import { paintTextRun } from './engine/textMask.js';
  import type { MaskFn } from './engine/renderer/core.js';
  import type { MetalTextProps } from './types.js';
  import { watchDpr } from './watchDpr.js';

  let {
    children, font, color, strength = 1, theme, reflectionTargets, className, class: classList,
    innerShadow = defaults.innerShadow, glow = false, glowGain = defaults.glowGain,
    metalOpacity = defaults.metalOpacity, shaderScale = defaults.shaderScale,
  }: MetalTextProps = $props();

  let root = $state<HTMLDivElement | null>();
  let text = $state<HTMLSpanElement>();
  let label = $state('');
  let revision = $state(0);

  // A snippet can change its text without changing either its identity or width.
  $effect(() => {
    const span = text;
    if (!span) return;
    const sync = () => { label = span.textContent ?? ''; };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(span, { childList: true, characterData: true, subtree: true });
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) revision++; });
    return () => { alive = false; observer.disconnect(); };
  });

  const mask = $derived.by((): MaskFn => {
    void label; void font; void revision;
    return (ctx, _w, _h, dpr) => {
      if (root && text) paintTextRun(ctx, root, text, dpr);
    };
  });

  $effect(() => {
    const host = root, span = text, shadow = innerShadow;
    if (!host || !span || !shadow || host.hasAttribute('data-metal-fx-unsupported')) return;
    void mask;
    const canvas = document.createElement('canvas');
    canvas.className = 'metal-fx-text-rim';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:8';
    host.appendChild(canvas);
    const draw = () => drawInnerShadow(canvas, host, span, shadow);
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(host);
    const stopDpr = watchDpr(draw);
    return () => { stopDpr(); ro.disconnect(); canvas.remove(); };
  });
</script>

<MetalFx bind:ref={root} data-mfx-bare="" {theme} strength={strength * metalOpacity}
  {glowGain} disableGlow={!glow} {mask} {reflectionTargets} {shaderScale}
  borderRadius={4} style="background:transparent;border-radius:4px">
  <span bind:this={text} class={[className, classList]} style:font style:color
    style="letter-spacing:0;white-space:nowrap"
    aria-label={typeof children === 'string' ? children : label || undefined}>
    {#if typeof children === 'string'}{children}{:else}{@render children()}{/if}
  </span>
</MetalFx>
