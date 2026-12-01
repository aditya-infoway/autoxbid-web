import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";

function getVisibleCount(desktop: number) {
  if (window.matchMedia("(min-width: 64rem)").matches) return desktop;
  return window.matchMedia("(min-width: 40rem)").matches ? 3 : 2;
}

export function useCarousel(total: number, desktop: number) {
  const [visible, setVisible] = useState(() => getVisibleCount(desktop));
  const [position, setPosition] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const last = Math.max(0, total - visible);
  const index = Math.min(position, last);

  useEffect(() => {
    const update = () => {
      const count = getVisibleCount(desktop);
      setVisible(count);
      setPosition((current) => Math.min(current, Math.max(0, total - count)));
    };
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [desktop, total]);

  const move = useCallback((direction: number) => {
    setPosition((current) => Math.max(0, Math.min(Math.min(current, last) + direction, last)));
  }, [last]);

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return false;
    const touch = event.changedTouches[0];
    const x = touch.clientX - start.x;
    const y = touch.clientY - start.y;
    if (Math.abs(x) < 35 || Math.abs(x) <= Math.abs(y)) return false;
    move(x < 0 ? 1 : -1);
    return true;
  }

  return {
    index, last, move, onTouchStart, onTouchEnd,
    isVisible: (item: number) => item >= index && item < index + visible,
    style: { "--carousel-visible": visible, "--carousel-index": index } as CSSProperties,
  };
}
