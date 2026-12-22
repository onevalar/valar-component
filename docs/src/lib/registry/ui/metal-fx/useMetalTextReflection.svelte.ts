import { resolveElement, type MetalFxRef } from './types.js';
import { textMaskDataUrl } from './engine/textMask.js';

/**
 * Confine a proximity reflection to an element's glyphs.
 *
 * The engine paints reflections into a wrapper it inserts inside the target
 * (`[data-metal-fx-reflection]`, canvases inset:0). For a text node that
 * would light the whole line box and stroke its rectangle. This masks the
 * wrapper with the text rendered white-on-transparent, so only the
 * letterforms catch the light. Re-rendered on resize and once fonts load.
 */
export function useMetalTextReflection(ref: MetalFxRef): void {
  $effect(() => {
    const el = resolveElement(ref);
    if (!el) return;
    // Tells the engine to light this as letterforms, not as a chip: mirrored
    // metal only, no rim stroke / border highlight.
    const previous = el.getAttribute('data-metal-fx-text');
    el.setAttribute('data-metal-fx-text', '');
    let disposed = false;

    const apply = () => {
      if (disposed) return;
      const wrap = el.querySelector<HTMLElement>(':scope > [data-metal-fx-reflection]');
      // The mutation observer handles delayed attachment in dark mode.
      if (!wrap) return;
      const url = textMaskDataUrl(el, el);
      if (!url) return;
      const v = `url("${url}")`;
      wrap.style.maskImage = v;
      wrap.style.webkitMaskImage = v;
      wrap.style.maskRepeat = 'no-repeat';
      wrap.style.webkitMaskRepeat = 'no-repeat';
      wrap.style.maskSize = '100% 100%';
      wrap.style.webkitMaskSize = '100% 100%';
      // A mirror *replaces* what's under it. Additive blending on light-grey
      // text pushed everything to white and erased the metal's stripes and
      // dispersion fringes; normal compositing keeps them.
      wrap.style.mixBlendMode = 'normal';
    };

    apply();
    const ro = new ResizeObserver(() => apply());
    ro.observe(el);
    document.fonts?.ready.then(() => apply());
    // The engine tears down and re-inserts the wrapper whenever the owning
    // MetalFx's reflection effect re-runs — every new wrapper needs the mask.
    const mo = new MutationObserver((recs) => {
      for (const r of recs) {
        for (const n of Array.from(r.addedNodes)) {
          if (n instanceof HTMLElement && n.hasAttribute('data-metal-fx-reflection')) { apply(); return; }
        }
      }
    });
    mo.observe(el, { childList: true });

    return () => {
      disposed = true;
      if (previous === null) el.removeAttribute('data-metal-fx-text');
      else el.setAttribute('data-metal-fx-text', previous);
      ro.disconnect();
      mo.disconnect();
    };
  });
}
