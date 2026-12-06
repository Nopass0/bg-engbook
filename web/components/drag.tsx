"use client";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";

type DragItem = { id: number; label: string; x: number; y: number };
export function useDragGesture(
  onDrop: (id: number, target: HTMLElement) => void,
) {
  const root = useRef<HTMLDivElement>(null);
  const gesture = useRef<{
    id: number;
    label: string;
    x: number;
    y: number;
    moved: boolean;
    pointer: number;
  } | null>(null);
  const suppressClick = useRef(false);
  const [drag, setDrag] = useState<DragItem | null>(null);
  const [zone, setZone] = useState<string | null>(null);
  const targetAt = (x: number, y: number) => {
    const target = document
      .elementFromPoint(x, y)
      ?.closest<HTMLElement>("[data-drop]");
    return target && root.current?.contains(target) ? target : null;
  };
  function end(event: PointerEvent<HTMLButtonElement>, commit: boolean) {
    const current = gesture.current;
    if (!current || current.pointer !== event.pointerId) return;
    gesture.current = null;
    setDrag(null);
    setZone(null);
    if (!current.moved) return;
    suppressClick.current = true;
    const target = commit ? targetAt(event.clientX, event.clientY) : null;
    if (target) onDrop(current.id, target);
  }
  const bind = (id: number, label: string, onTap: () => void) => ({
    onPointerDown(event: PointerEvent<HTMLButtonElement>) {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick.current = false;
      gesture.current = {
        id,
        label,
        x: event.clientX,
        y: event.clientY,
        moved: false,
        pointer: event.pointerId,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove(event: PointerEvent<HTMLButtonElement>) {
      const current = gesture.current;
      if (!current || current.pointer !== event.pointerId) return;
      if (
        !current.moved &&
        Math.hypot(event.clientX - current.x, event.clientY - current.y) < 6
      )
        return;
      current.moved = true;
      setDrag({ id, label, x: event.clientX, y: event.clientY });
      setZone(targetAt(event.clientX, event.clientY)?.dataset.drop ?? null);
    },
    onPointerUp(event: PointerEvent<HTMLButtonElement>) {
      end(event, true);
    },
    onPointerCancel(event: PointerEvent<HTMLButtonElement>) {
      end(event, false);
    },
    onClick(event: MouseEvent<HTMLButtonElement>) {
      // A completed drag can remove the source before its pointer click
      // arrives. Never let that pending suppression swallow keyboard input.
      const suppressPointerClick = suppressClick.current && event.detail > 0;
      suppressClick.current = false;
      if (!suppressPointerClick) onTap();
    },
  });
  return { root, bind, drag, zone };
}
export function DragPreview({ item }: { item: DragItem | null }) {
  return item
    ? createPortal(
        <span
          aria-hidden="true"
          className="drag-preview"
          style={{ left: item.x, top: item.y }}
        >
          {item.label}
        </span>,
        document.body,
      )
    : null;
}
