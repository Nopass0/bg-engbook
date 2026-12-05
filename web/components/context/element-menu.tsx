"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { audio } from "../../lib/api";
import { contextActions, type ContextAction, type ContextSubject } from "./actions";

type Popup = { x: number; y: number; opener: HTMLElement | null; actions: ContextAction[] };

function findSubject(target: Element, includeSelection: boolean): ContextSubject | null {
  const phrase = target.closest<HTMLElement>("[data-engbook-phrase]");
  if (phrase?.dataset.engbookPhrase) return { kind: "phrase", text: phrase.dataset.engbookPhrase };
  const image = target.closest<HTMLImageElement>("article.lesson img") ??
    target.closest("[data-engbook-figure]")?.querySelector<HTMLImageElement>("img");
  if (image) return { kind: "image", text: image.alt, url: image.currentSrc || image.src };
  const code = target.closest("article.lesson code");
  if (code) return { kind: "code", text: code.textContent ?? "" };
  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (link) return { kind: "link", text: link.textContent ?? "", url: link.href };
  const selected = includeSelection ? window.getSelection() : null;
  if (selected?.anchorNode && target.contains(selected.anchorNode) && selected.toString().trim())
    return { kind: "selection", text: selected.toString() };
  return null;
}

const useNative = (target: Element) =>
  target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-own-context-menu]');

export function ElementMenu() {
  const [popup, setPopup] = useState<Popup | null>(null);
  const [notice, setNotice] = useState("");
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const show = (target: Element, x: number, y: number, selection: boolean) => {
      if (useNative(target)) return false;
      const subject = findSubject(target, selection);
      const actions = subject ? contextActions(subject, location.href) : [];
      if (!actions.length) return false;
      const opener = target.closest<HTMLElement>('button, a[href], [tabindex]') ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      setNotice("");
      setPopup({ actions, x, y, opener });
      return true;
    };
    const context = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const rect = event.target.getBoundingClientRect();
      const keyboard = event.clientX === 0 && event.clientY === 0;
      if (show(event.target, keyboard ? rect.left : event.clientX, keyboard ? rect.bottom : event.clientY, true))
        event.preventDefault();
      else setPopup(null);
    };
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      if (event.key !== "ContextMenu" && !(event.key === "F10" && event.shiftKey)) return;
      const rect = event.target.getBoundingClientRect();
      if (show(event.target, rect.left, rect.bottom, true)) event.preventDefault();
    };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const trigger = event.target.closest<HTMLElement>("[data-engbook-context-trigger]");
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      show(trigger, rect.left, rect.bottom, false);
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setPopup(null);
    };
    const dismiss = () => setPopup(null);
    document.addEventListener("contextmenu", context);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("click", click);
    window.addEventListener("resize", dismiss);
    window.addEventListener("popstate", dismiss);
    return () => {
      document.removeEventListener("contextmenu", context);
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("click", click);
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("popstate", dismiss);
    };
  }, []);

  useLayoutEffect(() => {
    if (!popup || !menu.current) return;
    const element = menu.current;
    const { width, height } = element.getBoundingClientRect();
    element.style.left = Math.max(8, Math.min(popup.x, window.innerWidth - width - 8)) + "px";
    element.style.top = Math.max(8, Math.min(popup.y, window.innerHeight - height - 8)) + "px";
    element.querySelector<HTMLElement>('[role="menuitem"]')?.focus({ preventScroll: true });
  }, [popup]);

  const close = () => {
    setPopup(null);
    popup?.opener?.focus({ preventScroll: true });
  };
  const run = async (action: ContextAction) => {
    close();
    try {
      if (action.id === "copy") {
        if (!navigator.clipboard) throw new Error("Буфер обмена недоступен");
        await navigator.clipboard.writeText(action.value);
        setNotice("Скопировано");
      } else if (action.id === "open") {
        window.open(action.value, "_blank", "noopener,noreferrer");
      } else {
        await audio(action.value);
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Не удалось выполнить действие");
    }
  };

  return <>
    {popup && <div
      ref={menu}
      role="menu"
      aria-label="Действия с элементом"
      className="context card element-context"
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setPopup(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
        }
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
        const index = items.indexOf(document.activeElement as HTMLButtonElement);
        const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 :
          (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items[next]?.focus();
      }}
    >
      {popup.actions.map((action) => <button role="menuitem" type="button" key={action.id} onClick={() => void run(action)}>
        {action.label}
      </button>)}
    </div>}
    <div className="element-context-status" role="status" aria-live="polite">{notice}</div>
  </>;
}
