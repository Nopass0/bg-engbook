import { useEffect, useRef } from "react";
import { BookImage, Check, CircleHelp, RotateCcw, Volume2, X } from "lucide-react";
import { Button } from "../ui/button";
import { ratings, wordMedia, type Rating, type Word } from "./model";

export function ReviewDeck({
  active, dueCount, preview, revealed, pending, loading, failed, reveal, rate, speak, close,
}: {
  active?: Word;
  dueCount: number;
  preview: boolean;
  revealed: boolean;
  pending: boolean;
  loading: boolean;
  failed: boolean;
  reveal: () => void;
  rate: (rating: Rating) => void;
  speak: () => void;
  close: () => void;
}) {
  const answer = useRef<HTMLHeadingElement>(null);
  const cover = wordMedia(active?.term ?? "");

  useEffect(() => {
    if (revealed) answer.current?.focus();
  }, [revealed, active?.id]);

  return (
    <section
      className="lexicon-deck"
      aria-labelledby="lexicon-practice"
      onKeyDown={(event) => {
        if (!active || !revealed || preview || pending || event.repeat ||
            event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const shortcut = ratings.find((_, i) => event.key === String(i + 1));
        if (shortcut) {
          event.preventDefault();
          rate(shortcut[0]);
        }
      }}
    >
      <header className="lexicon-deck__header">
        <div>
          <span className="lexicon-kicker"><RotateCcw size={15} aria-hidden="true" /> {preview ? "Карточка" : "Повторение FSRS"}</span>
          <h2 id="lexicon-practice" tabIndex={-1}>{preview ? "Просмотр без оценки" : "Вспомните перевод"}</h2>
        </div>
        {preview ? (
          <Button variant="ghost" type="button" onClick={close}><X size={17} aria-hidden="true" /> Закрыть</Button>
        ) : (
          <span className="lexicon-deck__count" aria-live="polite">{dueCount} в очереди</span>
        )}
      </header>
      {active ? (
        <div className="lexicon-study-card" key={active.id}>
          <div className="lexicon-study-card__front">
            <div>
              <span className="lexicon-kicker">EN · RU</span>
              <h3 lang="en">{active.term}</h3>
            </div>
            <Button variant="ghost" type="button" onClick={speak}><Volume2 size={18} aria-hidden="true" /> Слушать</Button>
          </div>
          {!revealed ? (
            <div className="lexicon-study-card__prompt">
              <p><CircleHelp size={17} aria-hidden="true" /> Произнесите свой вариант, затем сравните.</p>
              <Button type="button" onClick={reveal}>Показать перевод</Button>
            </div>
          ) : (
            <div className="lexicon-answer">
              {cover && <img src={cover.image.src} alt={cover.image.alt} />}
              <div className="lexicon-answer__body">
                <span className="lexicon-kicker">Перевод</span>
                <h4 ref={answer} tabIndex={-1}>{active.translation}</h4>
                {cover?.example && <p lang="en">{cover.example}</p>}
              </div>
            </div>
          )}
          {revealed && !preview && (
            <fieldset className="lexicon-ratings" disabled={pending}>
              <legend>Насколько легко вспомнили?</legend>
              {ratings.map(([value, label], i) => (
                <Button variant="ghost" type="button" key={value} aria-keyshortcuts={String(i + 1)} onClick={() => rate(value)}>
                  <span aria-hidden="true">{i + 1}</span> {label}
                </Button>
              ))}
            </fieldset>
          )}
          {revealed && preview && <p className="lexicon-study-card__note">Просмотр не меняет дату повторения.</p>}
        </div>
      ) : (
        <div className="lexicon-deck__empty">
          {loading || failed ? <BookImage size={30} aria-hidden="true" /> : <Check size={30} aria-hidden="true" />}
          <p>{loading ? "Загружаю карточки…" : failed ?
            "Не удалось получить очередь повторения." : "На сейчас всё. Следующие карточки появятся по расписанию."}</p>
        </div>
      )}
    </section>
  );
}
