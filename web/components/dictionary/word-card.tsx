import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BookOpen, Copy, Ellipsis, Eye, PencilLine, Volume2 } from "lucide-react";
import { Button } from "../ui/button";
import { dueLabel, isDue, wordMedia, type Word } from "./model";

export function WordCard({
  word, now, menuOpen, onMenuChange, speak, copy, preview, edit,
}: {
  word: Word;
  now: number;
  menuOpen: boolean;
  onMenuChange: (id: string, open: boolean) => void;
  speak: (word: Word) => void;
  copy: (word: Word) => void;
  preview: (word: Word) => void;
  edit: (word: Word) => void;
}) {
  const menuId = useId();
  const card = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [openAbove, setOpenAbove] = useState(false);
  const media = wordMedia(word.term);
  const setMenuOpen = useCallback((open: boolean) => onMenuChange(word.id, open), [onMenuChange, word.id]);

  useEffect(() => {
    if (!menuOpen) return;
    menu.current?.querySelector("button")?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !card.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menuOpen, setMenuOpen]);

  function showMenu() {
    const anchor = trigger.current?.getBoundingClientRect();
    setOpenAbove(Boolean(anchor && window.innerHeight - anchor.bottom < 205 && anchor.top > 205));
    setMenuOpen(true);
  }

  function closeMenu(restoreFocus: boolean) {
    if (restoreFocus) trigger.current?.focus();
    setMenuOpen(false);
  }

  const actions = [
    { label: "Открыть карточку", icon: Eye, run: preview },
    { label: "Слушать слово", icon: Volume2, run: speak },
    { label: "Копировать слово", icon: Copy, run: copy },
    { label: "Изменить перевод", icon: PencilLine, run: edit },
  ];

  return (
    <article
      ref={card}
      className="lexicon-word"
      data-own-context-menu
      onContextMenu={(event) => {
        event.preventDefault();
        event.stopPropagation();
        showMenu();
      }}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenu(false);
      }}
    >
      <div className="lexicon-word__art">
        {media ? (
          <img src={media.image.src} alt={media.image.alt} loading="lazy" />
        ) : (
          <BookOpen size={32} strokeWidth={1.35} aria-hidden="true" />
        )}
      </div>
      <div className="lexicon-word__body">
        <p className={`lexicon-word__due${isDue(word, now) ? " is-due" : ""}`}>{dueLabel(word.due, now)}</p>
        <h3 lang="en">{word.term}</h3>
        <p>{word.translation}</p>
        {media?.example && <p className="lexicon-word__example" lang="en">{media.example}</p>}
        <Button className="lexicon-word__sound" variant="ghost" type="button" onClick={() => speak(word)}>
          <Volume2 size={16} aria-hidden="true" /> Слушать
        </Button>
      </div>
      <div className="lexicon-word__actions">
        <Button
          className="lexicon-word__trigger"
          variant="ghost"
          type="button"
          ref={trigger}
          aria-label={`Действия: ${word.term}`}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? menuId : undefined}
          onClick={() => menuOpen ? closeMenu(false) : showMenu()}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
              event.preventDefault();
              showMenu();
            }
          }}
        >
          <Ellipsis size={21} aria-hidden="true" />
        </Button>
        {menuOpen && (
          <div
            id={menuId} ref={menu} role="menu" aria-label={`Действия: ${word.term}`}
            className={`lexicon-menu${openAbove ? " lexicon-menu--above" : ""}`}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                closeMenu(true);
              }
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
              const items = Array.from(event.currentTarget.querySelectorAll("button"));
              const index = items.indexOf(document.activeElement as HTMLButtonElement);
              const offset = event.key === "ArrowUp" ? -1 : 1;
              const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 :
                (index + offset + items.length) % items.length;
              event.preventDefault();
              items[next]?.focus();
            }}
          >
            {actions.map(({ label, icon: Icon, run }) => (
              <button type="button" role="menuitem" tabIndex={-1} key={label} onClick={() => {
                closeMenu(true);
                run(word);
              }}>
                <Icon size={17} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
