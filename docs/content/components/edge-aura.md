---
title: Edge Aura
description: Organic Canvas 2D screen-edge or container-edge ambient glow with spring physics and reduced-motion support.
component: true
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import PMAddComp from "$lib/components/pm-add-comp.svelte";
</script>

<ComponentPreview name="edge-aura-demo"><div></div></ComponentPreview>

## Installation

<PMAddComp name="edge-aura" />

## Contract

Switch between container and viewport in the Playground and try a click, typing or a save pulse. Choose Custom · Theme stops to loop through four theme colors. Copy usage resolves the stops to RGB values for the current canvas. Switch themes and copy again for the other palette.

Available across Svelte, React, and Vue via the same zero-dependency MIT Canvas 2D engine (`takuyajodai/edge-aura` v0.6.0).

- `mode`: `"container"` (default, hugs nearest positioned parent with `ResizeObserver`) or `"viewport"` (fixed full-viewport click-through overlay).
- `palette`: `"valar"` (default restrained primary-blue & cool-neutral palette) plus `"opal"`, `"aurora"`, `"sunset"`, `"ocean"`, `"sakura"`, `"ember"`, `"ultraviolet"`, or a custom `EdgeAuraPaletteStops` array. Reactive crossfade on change.
- `state`: `"idle"` | `"typing"` controlling rotation speed and energy response.
- `active`: `true` by default; `false` freezes the current frame without clearing the canvas.
- `savedAt`: monotonic timestamp triggering an ambient save pulse when changed while not typing.
- `kindle(x, y)`: imperative entrance wavefront reveal exposed via component ref/export.
- Accessibility & power: `aria-hidden="true"`, `pointer-events: none`, automatic quiescent frame-rate throttling, tab visibility pause, and static calm fallback under `prefers-reduced-motion: reduce`.
