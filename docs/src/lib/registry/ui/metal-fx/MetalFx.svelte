<script module lang="ts">
  import { onMount, untrack } from 'svelte';
  import { ensureStylesInjected } from './styles.js';
  import { resolveElement, type MetalFxProps } from './types.js';
  import {
    isMetalFxSupported, PILL_SHADER_SCALE, CIRCLE_SHADER_SCALE,
    type MetalFxInstance, type MaskFn,
  } from './engine/renderer/core.js';
  import {
    createInstance, destroyInstance, updateInstance, redrawInstance, refreshInstanceDpr,
    setGlowCallback, setInstanceVisible, registerGlowInstance, setSharedPreset,
  } from './engine/renderer/loop.js';
  import {
    carryGlowState, injectGlow, updateGlow, updateGlowMask, type GlowHandles, type GlowOptions,
  } from './engine/glow/glow.js';
  import { subscribeGlowConfig } from './engine/glow/config.js';
  import { attachCursorLight, detachCursorLight } from './engine/cursor/light.js';
  import { RIM_DEFAULTS, injectRim, removeRim, updateRim, type RimHandles } from './engine/rim.js';
  import { addReflectionTarget, removeReflectionTarget } from './engine/reflection/paint.js';
  import { scheduleReflectionPaint } from './engine/reflection/reflectionScheduler.js';
  import { watchDpr } from './watchDpr.js';

  ensureStylesInjected();

  // The shared loop services one glow per frame, round-robin across all hosts.
  type Theme = 'light' | 'dark';
  const glows = new Map<MetalFxInstance, { handles: GlowHandles; themeRef: { current: Theme } }>();
  setGlowCallback((inst, now) => {
    const entry = glows.get(inst);
    return entry ? updateGlow(entry.handles, inst, now, inst.opacityMul * inst.glowGain, entry.themeRef.current) : false;
  });

  // Sample the glyph alpha on a ~2 CSS pixel grid for the halo's travel path.
  function glowMask(mask: MaskFn, w: number, h: number): Pick<GlowOptions, 'samplePoints' | 'maskDataUrl'> {
    const dpr = window.devicePixelRatio || 1;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    const ctx = canvas.getContext('2d');
    if (!ctx) return {};
    ctx.fillStyle = '#fff';
    mask(ctx, canvas.width, canvas.height, dpr);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const samplePoints = [];
    const step = Math.max(1, Math.round(2 * dpr));
    for (let y = step >> 1; y < canvas.height; y += step) {
      for (let x = step >> 1; x < canvas.width; x += step) {
        if (pixels[(y * canvas.width + x) * 4 + 3] > 128) samplePoints.push({ x: x / dpr, y: y / dpr });
      }
    }
    return { samplePoints, maskDataUrl: canvas.toDataURL('image/png') };
  }
</script>

<script lang="ts">
  let {
    children, ref: externalRef = $bindable(), class: classList, className, style,
    variant = 'button', preset = 'chromatic', theme = 'auto', strength = 1, glowGain = 1,
    paused = false, borderRadius, normalizeHostStyles = true, reflectionTargets,
    disableGlow = false, innerShadow, shaderScale, ringCssPx, scale = 1, mask,
    glowMode = 'mask', ...rest
  }: MetalFxProps = $props();

  let ref = $state<HTMLDivElement | null>(null);
  function setHost(node: HTMLDivElement | null) {
    ref = externalRef = node;
  }

  // Keep the server and first client render identical until WebGL can be probed.
  let supported = $state<boolean>();
  onMount(() => { supported = isMetalFxSupported(); });
  let canvas = $state<HTMLCanvasElement>();
  let content = $state<HTMLDivElement>();
  let glowHost = $state<HTMLDivElement>();
  let rimHost = $state<HTMLDivElement>();
  let ready = $state(false);
  let radius = $state<number>();
  let systemTheme = $state<Theme>('dark');
  const resolved = $derived(theme === 'auto' ? systemTheme : theme);
  const shape = $derived(variant === 'circle' ? 'circle' : 'pill');
  const opacity = $derived(Math.min(1, Math.max(0, strength)));

  $effect(() => {
    if (theme !== 'auto' || !window.matchMedia) return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => { systemTheme = query.matches ? 'dark' : 'light'; };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  });

  $effect(() => {
    const root = ref;
    const hostCanvas = canvas;
    const glowContainer = glowHost;
    const childContainer = content;
    if (!supported || !root || !hostCanvas || !glowContainer || !childContainer) return;
    const fallbackRadius = parseFloat(getComputedStyle(root).borderTopLeftRadius) || 0;
    const measure = () => {
      const rect = root.getBoundingClientRect();
      const cssWidth = Math.max(1, Math.round(rect.width));
      const cssHeight = Math.max(1, Math.round(rect.height));
      const maxRadius = Math.min(cssWidth, cssHeight) / 2;
      const child = childContainer.firstElementChild;
      const childRadius = child ? parseFloat(getComputedStyle(child).borderTopLeftRadius) : 0;
      const cornerRadius = shape === 'circle' ? maxRadius : Math.min(maxRadius, borderRadius ?? (childRadius || fallbackRadius));
      return { cssWidth, cssHeight, cornerRadius };
    };

    let glow: GlowHandles | undefined;
    let rim: RimHandles | null = null;
    let dimensions = $state.raw(untrack(measure));
    const inst: MetalFxInstance = untrack(() => createInstance({
      hostCanvas, ...dimensions, kind: shape, paused, shaderScale, ringCssPx, scale, mask,
      onFirstCopy: () => { ready = true; },
      onComposite: () => {
        if (glow) updateGlowMask(glow, inst.deform);
        if (rim) updateRim(rim, inst.deform);
      },
    }));
    registerGlowInstance(inst);
    attachCursorLight();
    const debug = globalThis as { __MFX_DEBUG__?: boolean; __mfxGlow?: unknown };
    if (debug.__MFX_DEBUG__) debug.__mfxGlow = glows;

    $effect(() => setSharedPreset(preset, resolved));
    $effect(() => {
      updateInstance(inst, {
        kind: shape, scale, mask: mask ?? null, paused,
        shaderScale: shaderScale ?? (shape === 'circle' ? CIRCLE_SHADER_SCALE : PILL_SHADER_SCALE) * scale,
        ringCssPx: ringCssPx ?? (shape === 'circle' ? 2 : 1) * scale,
        opacityMul: opacity, glowGain: Math.max(0, glowGain),
      });
      if (inst.paused && inst.everCopied) untrack(() => redrawInstance(hostCanvas));
    });

    const resize = (force = false) => {
      const next = measure();
      if (!force && next.cssWidth === inst.cssWidth && next.cssHeight === inst.cssHeight && next.cornerRadius === inst.cornerRadius) return;
      dimensions = next;
      updateInstance(inst, next);
      if (inst.paused && inst.everCopied) redrawInstance(hostCanvas);
    };
    $effect(() => {
      // Radius can also change with the theme without changing the box.
      void resolved;
      resize();
    });
    $effect(() => { radius = dimensions.cornerRadius; });

    const themeRef = { get current() { return resolved; } };
    const rebuildGlow = () => {
      const { cssWidth: width, cssHeight: height, cornerRadius } = dimensions;
      const previous = glow;
      glowContainer.replaceChildren();
      glow = injectGlow(glowContainer, {
        width, height, cornerRadius, kind: shape, scale,
        ...(mask && glowMode === 'mask' ? glowMask(mask, width, height) : {}),
      });
      if (previous) carryGlowState(previous, glow);
      glows.set(inst, { handles: glow, themeRef });
    };
    $effect(rebuildGlow);
    const unsubscribe = subscribeGlowConfig((markupChanged) => { if (markupChanged) rebuildGlow(); });

    $effect(() => {
      if (!rimHost || !innerShadow) return;
      const { cssWidth: width, cssHeight: height, cornerRadius } = dimensions;
      rim = injectRim(rimHost, {
        width, height, cornerRadius, kind: shape, ring: ringCssPx ?? (shape === 'circle' ? 2 : 1) * scale,
      }, innerShadow === true ? RIM_DEFAULTS : { ...RIM_DEFAULTS, ...innerShadow });
      return () => { removeRim(rim); rim = null; };
    });

    $effect(() => {
      if (resolved !== 'dark' || !reflectionTargets) return;
      const targets: HTMLElement[] = [];
      for (const target of reflectionTargets) {
        if (!target) continue;
        const options = 'ref' in target ? target : { ref: target };
        const el = resolveElement(options.ref);
        if (!el) continue;
        addReflectionTarget(el, inst, root, options.strength ?? 1);
        targets.push(el);
      }
      inst.onAfterFrame = scheduleReflectionPaint;
      return () => {
        inst.onAfterFrame = undefined;
        for (const el of targets) removeReflectionTarget(el);
      };
    });

    let frame = 0;
    const ro = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; resize(); });
    });
    ro.observe(root);
    const stopDpr = watchDpr(() => { if (refreshInstanceDpr(inst)) resize(true); });
    const io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(
      entries => { for (const e of entries) setInstanceVisible(inst, e.isIntersecting); },
      { rootMargin: '64px' },
    );
    io?.observe(root);
    return () => {
      detachCursorLight();
      ro.disconnect();
      io?.disconnect();
      stopDpr();
      unsubscribe();
      if (frame) cancelAnimationFrame(frame);
      glows.delete(inst);
      destroyInstance(inst);
      glowContainer.replaceChildren();
    };
  });
</script>

{#if supported !== false}
  <div {...rest} bind:this={() => ref, setHost} class={['metal-fx-root', className, classList]}
    data-variant={variant} data-shape={shape} data-theme={resolved}
    data-paused={paused ? 'true' : undefined} data-normalize={String(normalizeHostStyles)}
    style={radius == null ? style : `${style ?? ''};--mfx-radius:${radius}px;border-radius:${radius}px`}
    style:--mfx-strength={opacity}
    style:opacity={ready || !supported ? 1 : 0} style:visibility={ready || !supported ? 'visible' : 'hidden'}
    style:transition={ready ? 'opacity 0.15s ease-out' : 'none'}>
    <canvas bind:this={canvas} class="metal-fx-canvas" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
    <div class="metal-fx-inner" aria-hidden="true" style="position:absolute;inset:3px"></div>
    <div bind:this={glowHost} class="metal-fx-glow-host" aria-hidden="true"
      style="position:absolute;inset:0;pointer-events:none;z-index:3;border-radius:inherit"
      style:display={disableGlow ? 'none' : undefined}></div>
    {#if innerShadow}
      <div bind:this={rimHost} aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;z-index:4"></div>
    {/if}
    <div bind:this={content} class="metal-fx-content">{@render children()}</div>
  </div>
{:else}
  <div {...rest} bind:this={() => ref, setHost} class={['metal-fx-fallback', className, classList]}
    data-metal-fx-unsupported="" style="display:inline-flex;{style ?? ''}">{@render children()}</div>
{/if}
