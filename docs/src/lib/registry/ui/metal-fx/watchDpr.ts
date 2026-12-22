// Browser zoom can change device pixels while leaving the CSS box untouched.
export function watchDpr(redraw: () => void) {
  let query: MediaQueryList | undefined;
  const stop = () => query?.removeEventListener('change', change);
  function watch() {
    query = window.matchMedia?.(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    query?.addEventListener('change', change);
  }
  function change() {
    stop();
    redraw();
    watch();
  }
  watch();
  return stop;
}
