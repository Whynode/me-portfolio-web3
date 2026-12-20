import { useLayoutEffect, useRef } from 'react';

// Justified text where the last line is stretched only when it is already nearly full.
// Glyph widths differ between devices and installed fonts, so the check runs in the browser
// (on mount, resize, font load and when deps change) instead of trusting a fixed design measurement.
export function useSmartJustify<T extends HTMLElement>(deps: unknown[] = [], minFill = 0.8) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const apply = () => {
      el.style.textAlignLast = 'left';
      const range = document.createRange();
      range.selectNodeContents(el);
      const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
      if (!rects.length) return;
      const box = el.getBoundingClientRect();
      const lastTop = Math.max(...rects.map((r) => r.top));
      const lastRight = Math.max(...rects.filter((r) => Math.abs(r.top - lastTop) < 4).map((r) => r.right));
      const fill = (lastRight - box.left) / box.width;
      el.style.textAlignLast = fill >= minFill && window.innerWidth >= 768 ? 'justify' : 'left';
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    document.fonts?.ready.then(apply);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
