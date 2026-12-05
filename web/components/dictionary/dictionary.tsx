"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Image as ImageIcon, Plus, Search } from "lucide-react";
import { api, audio, session, unwrap, words } from "../../lib/api";
import { Button } from "../ui/button";
import { dueWords, filterWords, wordMedia, type Filter, type Rating, type Word } from "./model";
import { ReviewDeck } from "./review-deck";
import { WordCard } from "./word-card";
import "./dictionary.scss";

const filters: [Filter, string][] = [
  ["all", "Все"], ["due", "К повторению"], ["illustrated", "С иллюстрациями"],
];
const emptyWords: Word[] = [];

export function Dictionary() {
  const token = session((s) => s.token);
  // Isolate form, preview and notices between accounts.
  return <Vocabulary key={token} token={token} />;
}

function Vocabulary({ token }: { token: string }) {
  const cache = useQueryClient();
  const queryKey = ["words", token] as const;
  const query = useQuery({ queryKey, queryFn: words, refetchInterval: 60_000 });
  const [now, setNow] = useState(() => Date.now());
  const [term, setTerm] = useState("");
  const [translation, setTranslation] = useState("");
  const [editing, setEditing] = useState(false);
  const [preview, setPreview] = useState("");
  const [revealed, setRevealed] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [menu, setMenu] = useState("");
  const [notice, setNotice] = useState("");
  const [actionError, setActionError] = useState("");
  const translationInput = useRef<HTMLInputElement>(null);
  const wordInput = useRef<HTMLInputElement>(null);
  const reviewSection = useRef<HTMLDivElement>(null);
  const initialPreviewTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (preview) reviewSection.current?.querySelector<HTMLElement>("#lexicon-practice")?.focus();
  }, [preview]);

  const save = useMutation({
    mutationFn: (input: { term: string; translation: string }) => api.words.post(input).then(unwrap),
    onSuccess: async (_, input) => {
      setTerm("");
      setTranslation("");
      setEditing(false);
      setNotice(`Сохранено: ${input.term}`);
      await cache.invalidateQueries({ queryKey, exact: true });
      wordInput.current?.focus();
    },
  });

  const review = useMutation({
    mutationFn: ({ id, rating }: { id: string; rating: Rating }) =>
      api.words({ id }).review.post({ rating }).then(unwrap),
    onSuccess: async (result, { id }) => {
      const changedAt = Date.now();
      const updated = new Date(result.due);
      if (Number.isFinite(updated.valueOf())) {
        cache.setQueryData<Word[]>(queryKey, (previous) => previous?.map((card) =>
          card.id === id ? { ...card, due: updated } : card,
        ));
      }
      setNow(changedAt);
      setRevealed("");
      setNotice("Ответ сохранён. Дата следующего повторения обновлена.");
      await cache.invalidateQueries({ queryKey, exact: true });
      reviewSection.current?.querySelector<HTMLElement>("#lexicon-practice")?.focus();
    },
  });

  const all = query.data ?? emptyWords;
  // New cards are due when the server stores them. A fresh response must not
  // evaluate their schedule against the older clock from before the mutation.
  const currentTime = Math.max(now, query.dataUpdatedAt);
  const due = dueWords(all, currentTime);
  const selected = all.find((word) => word.id === preview);
  const active = selected ?? due[0];
  const list = filterWords(all, filter, search, currentTime);
  const illustratedCount = all.filter((word) => !!wordMedia(word.term)).length;
  const error = query.error?.message || save.error?.message || review.error?.message || actionError;
  const changeMenu = useCallback((id: string, open: boolean) => {
    setMenu((current) => open ? id : current === id ? "" : current);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (save.isPending || !term.trim() || !translation.trim()) return;
    setNotice("");
    setActionError("");
    save.mutate({ term: term.trim(), translation: translation.trim() });
  }

  function speak(word: Word) {
    setActionError("");
    void audio(word.term).catch((error: unknown) =>
      setActionError(error instanceof Error ? error.message : "Озвучка недоступна"),
    );
  }

  function copy(word: Word) {
    setActionError("");
    setNotice("");
    if (!navigator.clipboard?.writeText) {
      setActionError("Буфер обмена недоступен в этом браузере.");
      return;
    }
    void navigator.clipboard.writeText(word.term).then(
      () => setNotice(`Скопировано: ${word.term}`),
      () => setActionError("Не удалось скопировать. Выделите слово и скопируйте вручную."),
    );
  }

  function openPreview(word: Word) {
    if (review.isPending) return;
    initialPreviewTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setRevealed("");
    setPreview(word.id);
  }

  function closePreview() {
    setPreview("");
    setRevealed("");
    initialPreviewTrigger.current?.focus();
    initialPreviewTrigger.current = null;
  }

  function edit(word: Word) {
    if (save.isPending) return;
    save.reset();
    setTerm(word.term);
    setTranslation(word.translation);
    setEditing(true);
    translationInput.current?.focus();
  }

  return (
    <section className="page lexicon" aria-labelledby="lexicon-title">
      <header className="lexicon-hero">
        <div>
          <span className="lexicon-kicker"><BookOpen size={16} aria-hidden="true" /> ENGBOOK · Практика</span>
          <h1 id="lexicon-title">Словарь</h1>
          <p>Слово → образ → фраза. Вспоминайте перевод, сверяйтесь с иллюстрацией и возвращайтесь к словам по расписанию.</p>
        </div>
        <dl className="lexicon-stats">
          <div><dt>В словаре</dt><dd>{query.isPending ? "…" : all.length}</dd></div>
          <div><dt>К повторению</dt><dd>{query.isPending ? "…" : due.length}</dd></div>
          <div><dt>С иллюстрациями</dt><dd>{query.isPending ? "…" : illustratedCount}</dd></div>
        </dl>
      </header>
      <div className="lexicon-top">
        <div ref={reviewSection}>
          <ReviewDeck
            active={active} dueCount={due.length} preview={Boolean(selected)}
            revealed={Boolean(active && revealed === active.id)} pending={review.isPending}
            loading={query.isPending} failed={query.isError && !query.data}
            reveal={() => active && setRevealed(active.id)}
            rate={(rating) => {
              if (!active || active.id !== revealed || selected || review.isPending) return;
              setNotice("");
              setActionError("");
              review.mutate({ id: active.id, rating });
            }}
            speak={() => active && speak(active)} close={closePreview}
          />
        </div>
        <form className="lexicon-add" aria-label={editing ? "Изменить перевод" : "Новое слово"} onSubmit={submit}>
          <div>
            <span className="lexicon-kicker"><Plus size={16} aria-hidden="true" /> Личная коллекция</span>
            <h2>{editing ? "Изменить перевод" : "Новое слово"}</h2>
          </div>
          <label>Слово / фраза
            <input ref={wordInput} required maxLength={150} lang="en" placeholder="e.g. leave a note"
              readOnly={editing || save.isPending} value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </label>
          <label>Перевод
            <input ref={translationInput} required maxLength={300} placeholder="оставить записку"
              readOnly={save.isPending} value={translation} onChange={(e) => setTranslation(e.target.value)}
            />
          </label>
          <div className="lexicon-form-actions">
            <Button type="submit" disabled={save.isPending || !term.trim() || !translation.trim()}>
              {save.isPending ? "Сохраняю…" : editing ? "Сохранить перевод" : "Добавить"}
            </Button>
            {editing && <Button variant="ghost" type="button" disabled={save.isPending} onClick={() => {
              save.reset(); setEditing(false); setTerm(""); setTranslation(""); wordInput.current?.focus();
            }}>Отмена</Button>}
          </div>
          <small><ImageIcon size={15} aria-hidden="true" /> Иллюстрации из пройденных глав появляются автоматически.</small>
        </form>
      </div>
      {error && (
        <div className="lexicon-error" role="alert">
          <p>{error}</p>
          {query.isError && <Button type="button" variant="ghost" onClick={() => void query.refetch()}>Повторить запрос</Button>}
        </div>
      )}
      <p role="status" className="lexicon-notice">{notice}</p>
      <section className="lexicon-collection" aria-labelledby="lexicon-collection-heading">
        <header className="lexicon-collection__header">
          <h2 id="lexicon-collection-heading">Мои карточки</h2>
          <label className="lexicon-search">
            <Search size={19} aria-hidden="true" />
            <input type="search" aria-label="Найти слово или перевод" placeholder="Слово или перевод"
              value={search} onChange={(e) => { setSearch(e.target.value); setMenu(""); }}
            />
          </label>
        </header>
        <div className="lexicon-filters" role="group" aria-label="Фильтр карточек">
          {filters.map(([value, label]) => (
            <Button type="button" variant={filter === value ? "primary" : "ghost"} aria-pressed={filter === value}
              onClick={() => { setFilter(value); setMenu(""); }} key={value}>{label}</Button>
          ))}
        </div>
        {!query.isPending && (!query.isError || query.data) && (
          list.length ? (
            <div className="lexicon-grid">
              {list.map((word) => (
                <WordCard key={word.id} word={word} now={currentTime} menuOpen={menu === word.id}
                  onMenuChange={changeMenu} speak={speak} copy={copy} preview={openPreview} edit={edit} />
              ))}
            </div>
          ) : (
            <div className="lexicon-collection__empty">
              <p>{all.length ? "По этому фильтру карточек нет." : "Добавьте первое слово или пройдите тест в главе."}</p>
              {all.length > 0 && <Button variant="ghost" type="button" onClick={() => { setFilter("all"); setSearch(""); }}>Показать все</Button>}
            </div>
          )
        )}
      </section>
    </section>
  );
}
