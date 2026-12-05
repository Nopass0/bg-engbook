"use client";
import { useId, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Grip,
  RotateCcw,
  X,
  Zap,
} from "lucide-react";
import { api, unwrap } from "../lib/api";
import type { LessonData } from "./lesson";
import { Button } from "./ui/button";
import { DragPreview, useDragGesture } from "./drag";

function SentenceBoard({
  options,
  onChange,
}: {
  options: string[];
  onChange: (answer: string) => void;
}) {
  const [order, setOrder] = useState<number[]>([]);
  function update(next: number[]) {
    setOrder(next);
    onChange(
      next.length === options.length
        ? next.map((index) => options[index]).join(" ")
        : "",
    );
  }
  const { root, bind, drag, zone } = useDragGesture((index, target) => {
    const existing = order.filter((value) => value !== index);
    if (target.dataset.drop === "pool") {
      update(existing);
      return;
    }
    const before = Number(target.dataset.before);
    if (index === before) return;
    const position = existing.indexOf(before);
    if (position < 0) existing.push(index);
    else existing.splice(position, 0, index);
    update(existing);
  });
  function chip(index: number, placed: boolean) {
    const word = options[index];
    return (
      <button
        type="button"
        key={index}
        className="grammar-chip"
        data-drop={placed ? "sentence" : undefined}
        data-before={placed ? index : undefined}
        data-dragging={drag?.id === index}
        aria-label={(placed ? "Убрать " : "Добавить ") + word}
        {...bind(index, word, () =>
          update(
            placed ? order.filter((item) => item !== index) : [...order, index],
          ),
        )}
      >
        <Grip size={14} />
        <span lang="en">{word}</span>
      </button>
    );
  }
  return (
    <div ref={root} className="word-board">
      <p>
        Перетащите слова или нажимайте на них по порядку. В готовой строке слова
        можно менять местами.
      </p>
      <div
        className="drop-well"
        data-drop="sentence"
        data-active={zone === "sentence"}
        aria-label="Собранное предложение"
      >
        {order.length ? (
          order.map((index) => chip(index, true))
        ) : (
          <span>Перетащите слова сюда</span>
        )}
      </div>
      <div
        className="word-tray"
        data-drop="pool"
        data-active={zone === "pool"}
        aria-label="Слова для выбора"
      >
        {options.map((_, index) =>
          order.includes(index) ? null : chip(index, false),
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        Собрано {order.length} из {options.length}
      </span>
      {!!order.length && (
        <Button type="button" variant="ghost" onClick={() => update([])}>
          <RotateCcw size={15} /> Сбросить порядок
        </Button>
      )}
      <DragPreview item={drag} />
    </div>
  );
}

function MatchBoard({
  options,
  targets,
  onChange,
}: {
  options: string[];
  targets: string[];
  onChange: (answer: string) => void;
}) {
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [active, setActive] = useState<number | null>(null);
  function place(source: number, target: number | null) {
    const next = Object.fromEntries(
      Object.entries(matches).filter(([, placed]) => placed !== source),
    );
    if (target !== null) next[target] = source;
    setMatches(next);
    setActive(null);
    onChange(
      targets.every((_, i) => next[i] !== undefined)
        ? targets.map((_, i) => options[next[i]]).join("|")
        : "",
    );
  }
  const { root, bind, drag, zone } = useDragGesture((source, target) => {
    const key = target.dataset.drop;
    if (key === "pool") place(source, null);
    else if (key?.startsWith("pair-")) place(source, Number(key.slice(5)));
  });
  return (
    <div ref={root} className="word-board match-board">
      <p>
        Перетащите пример к подписи или выберите пример и нажмите на нужную
        подпись.
      </p>
      <div className="match-targets">
        {targets.map((label, index) => (
          <div
            key={label}
            data-drop={"pair-" + index}
            data-active={zone === "pair-" + index}
            className="drop-well match-row"
          >
            <button
              type="button"
              className="match-label"
              onClick={() => {
                if (active !== null) place(active, index);
                else if (matches[index] !== undefined)
                  place(matches[index], null);
              }}
            >
              {label}
              <ArrowRight size={16} />
            </button>
            {matches[index] !== undefined ? (
              <button
                type="button"
                className="grammar-chip"
                lang="en"
                aria-label={"Убрать " + options[matches[index]]}
                {...bind(matches[index], options[matches[index]], () =>
                  place(matches[index], null),
                )}
              >
                <Grip size={14} />
                {options[matches[index]]}
              </button>
            ) : (
              <span>Выберите пример</span>
            )}
          </div>
        ))}
      </div>
      <div className="word-tray" data-drop="pool" data-active={zone === "pool"}>
        {options.map((option, index) =>
          Object.values(matches).includes(index) ? null : (
            <button
              type="button"
              className="grammar-chip"
              key={index}
              lang="en"
              aria-pressed={active === index}
              {...bind(index, option, () =>
                setActive(active === index ? null : index),
              )}
            >
              <Grip size={14} />
              {option}
            </button>
          ),
        )}
      </div>
      <DragPreview item={drag} />
    </div>
  );
}

const sendAttempt = (id: string, answers: string[]) =>
  api.chapters({ id }).attempt.post({ answers }).then(unwrap);
export function Quiz({ id, lesson }: { id: string; lesson: LessonData }) {
  const cache = useQueryClient(),
    quizId = useId();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<Awaited<
    ReturnType<typeof sendAttempt>
  > | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState(0);
  const total = lesson.questions.length;
  const count = lesson.questions.filter((_, i) => answers[i]?.trim()).length;
  const set = (i: number, value: string) => {
    setResult(null);
    setAnswers((values) => ({ ...values, [i]: value }));
  };
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy || count < total) return;
    setBusy(true);
    setNotice("");
    try {
      setResult(
        await sendAttempt(
          id,
          lesson.questions.map((_, i) => answers[i] ?? ""),
        ),
      );
      await Promise.all([
        cache.invalidateQueries({ queryKey: ["profile"] }),
        cache.invalidateQueries({ queryKey: ["words"] }),
        cache.invalidateQueries({ queryKey: ["progress"] }),
      ]);
    } catch (error) {
      setNotice(
        error instanceof Error ? error.message : "Не удалось проверить ответы",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card quiz">
      <header className="quiz-header">
        <div>
          <div className="section-kicker">
            <ClipboardCheck size={18} /> Практика
          </div>
          <h2>Проверка знаний</h2>
        </div>
        <span className="quiz-count">
          <strong>{count}</strong> / {total} готово
        </span>
      </header>
      <progress max={total} value={count} aria-label="Заполнено заданий" />
      <form key={round} onSubmit={submit}>
        {lesson.questions.map((question, i) => (
          <fieldset
            key={i}
            className="quiz-question"
            data-result={
              result ? (result.correct[i] ? "correct" : "incorrect") : undefined
            }
            disabled={busy}
          >
            <legend>
              <span>{i + 1}</span>
              <span>{question.prompt}</span>
            </legend>
            {question.kind === "choice" ? (
              <div className="quiz-options">
                {question.options?.map((option) => (
                  <label className="quiz-option" key={option}>
                    <input
                      type="radio"
                      name={quizId + "-" + i}
                      checked={answers[i] === option}
                      onChange={() => set(i, option)}
                    />
                    <span lang="en">{option}</span>
                  </label>
                ))}
              </div>
            ) : question.kind === "order" ? (
              <SentenceBoard
                options={question.options ?? []}
                onChange={(answer) => set(i, answer)}
              />
            ) : question.kind === "match" ? (
              <MatchBoard
                options={question.options ?? []}
                targets={question.targets ?? []}
                onChange={(answer) => set(i, answer)}
              />
            ) : (
              <input
                lang="en"
                aria-label={question.prompt}
                placeholder="Введите ответ"
                value={answers[i] ?? ""}
                onChange={(event) => set(i, event.target.value)}
                autoComplete="off"
              />
            )}
            {result && (
              <div className="question-feedback" role="status">
                {result.correct[i] ? (
                  <>
                    <Check size={16} /> Верно
                  </>
                ) : (
                  <>
                    <X size={16} /> Ответ для сравнения{" "}
                    <span lang="en">
                      {result.solutions[i]?.replaceAll("|", " · ")}
                    </span>
                  </>
                )}
              </div>
            )}
          </fieldset>
        ))}
        <div className="quiz-actions">
          <Button disabled={busy || count < total || !!result} type="submit">
            {busy ? "Проверяем…" : "Проверить ответы"} <ArrowRight size={16} />
          </Button>
          {result && (
            <Button
              variant="ghost"
              type="button"
              onClick={() => {
                setResult(null);
                setAnswers({});
                setRound((value) => value + 1);
              }}
            >
              <RotateCcw size={16} /> Начать заново
            </Button>
          )}
        </div>
        {result && (
          <div className="quiz-result" role="status">
            <strong>
              {result.score} из {result.total} верно
            </strong>
            <div>
              {result.reward.xp > 0 && (
                <span>
                  <Zap size={15} /> +{result.reward.xp} XP
                </span>
              )}
              {result.reward.words > 0 && (
                <span>
                  <BookOpen size={15} /> Новые карточки: {result.reward.words}
                </span>
              )}
              {result.score < result.total && (
                <span>Вы можете исправить ответы и проверить их ещё раз.</span>
              )}
            </div>
          </div>
        )}
        {notice && <p role="alert">{notice}</p>}
      </form>
    </section>
  );
}
