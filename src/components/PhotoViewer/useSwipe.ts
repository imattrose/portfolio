import { useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

export function useSwipe(onPrevious: () => void, onNext: () => void) {
  const [offset, setOffset] = useState(0);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const hasMovedRef = useRef(false);

  const onPointerDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;

    hasMovedRef.current = false;
    startRef.current = { x: event.clientX, y: event.clientY };
    if (event.target instanceof Element) {
      event.target.setPointerCapture(event.pointerId);
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    const start = startRef.current;
    if (!event.isPrimary || !start) return;

    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (!hasMovedRef.current && Math.hypot(x, y) < 6) return;

    hasMovedRef.current = true;
    setOffset(Math.abs(x) > Math.abs(y) ? x : 0);
  };

  const onPointerCancel = () => {
    startRef.current = null;
    setOffset(0);
  };

  const onPointerUp = (event: PointerEvent) => {
    const start = startRef.current;
    if (!event.isPrimary || !start) return;

    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    const threshold = Math.min(60, window.innerWidth * 0.12);

    onPointerCancel();
    if (Math.abs(x) <= threshold || Math.abs(x) <= Math.abs(y)) return;

    hasMovedRef.current = true;
    if (x > 0) onPrevious();
    else onNext();
  };

  const onClickCapture = (event: MouseEvent) => {
    if (hasMovedRef.current && event.detail) event.stopPropagation();
  };

  return {
    offset,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onClickCapture,
    },
  };
}
