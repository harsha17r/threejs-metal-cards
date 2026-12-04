/* The loader only shows itself when loading is actually slow.

   On a fast connection the first cards are ready in under a second, and a
   loader that flashes for half a second makes the page feel slower than a
   plain dark screen does. So the dark cover is always there (it hides cards
   appearing one by one and the GPU's first-draw hitch), but the wave and the
   percentage stay invisible until LOADER_DELAY_MS after the page started
   loading. Keep in step with the `1s` delay on .garden-boot-shell in
   index.html.

   Kept in its own tiny module so main.jsx can use it without pulling the
   loader's animation libraries into the first bundle. */
export const LOADER_DELAY_MS = 1000;

/* Inline style for loader content. The delay counts from navigation start,
   not from when this element mounted, so a loader that is swapped in late
   (the React boot shell, then the in-app loader) keeps one timeline. Past
   the delay it shows at once rather than fading in again, so a loader
   already on screen never flickers when the next one replaces it. */
export function loaderRevealStyle() {
  const remaining = LOADER_DELAY_MS - performance.now();
  if (remaining <= 0) return { opacity: 1, animation: 'none' };
  return { animationDelay: `${Math.round(remaining)}ms` };
}
