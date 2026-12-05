"use client";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Clock3,
  Grip,
  Magnet,
} from "lucide-react";
import type { LessonData } from "./lesson";
import { Button } from "./ui/button";
import { DragPreview, useDragGesture } from "./drag";
import { RichText, Speak } from "./rich-text";

export function GrammarNotes({ lesson }: { lesson: LessonData }) {
  const notes = lesson.notes;
  if (!notes) return null;
  return (
    <section className="study-notes">
      <div className="reading-panel card">
        <h2>{notes.heading}</h2>
        {notes.paragraphs.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
      </div>
      <div className="card table-panel">
        <h2>Формы и примеры</h2>
        <div className="table-overflow">
          <table className="grammar-table">
            <thead>
              <tr>
                <th scope="col">Ситуация</th>
                <th scope="col">По-английски</th>
                <th scope="col">Что заметить</th>
              </tr>
            </thead>
            <tbody>
              {notes.patterns.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>
                    <Speak text={row.example} />
                  </td>
                  <td>
                    <RichText text={row.explanation} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function MemoryDeck({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const notes = lesson.notes;
  if (!notes?.mnemonics.length) return null;
  const current = notes.mnemonics[selected];
  return (
    <section className="card memory-deck">
      <div className="section-kicker">
        <Brain size={19} /> Мнемотехники
      </div>
      <h2>Как запомнить</h2>
      <div className="memory-options" aria-label="Мнемотехники">
        {notes.mnemonics.map((item, i) => (
          <Button
            key={item.title}
            variant="ghost"
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            {item.title}
          </Button>
        ))}
      </div>
      <div key={selected} className="memory-note" aria-live="polite">
        <strong>{current.title}</strong>
        <p>
          <RichText text={current.description} />
        </p>
      </div>
    </section>
  );
}

export function VocabularyPreview({ lesson }: { lesson: LessonData }) {
  const notes = lesson.notes;
  if (!notes?.vocabulary.length) return null;
  return (
    <section className="card vocabulary-preview">
      <div className="section-kicker">
        <BookOpen size={19} /> Словарь
      </div>
      <h2>Выражения из главы</h2>
      <p>
        Решите все задания верно, и карточки появятся в вашем словаре для
        повторения.
      </p>
      <dl>
        {notes.vocabulary.map(({ term, translation }) => (
          <div key={term}>
            <dt>
              <Speak text={term} />
            </dt>
            <dd>{translation}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const timelineStations = [
  ["past", "Прошлое"],
  ["present", "Настоящее"],
  ["future", "Будущее"],
] as const;
type Period = (typeof timelineStations)[number][0];
type Aspect = "simple" | "continuous" | "perfect" | "perfect-continuous";
const aspectNames: Record<Aspect, string> = {
  simple: "Факт или событие",
  continuous: "Процесс в выбранный момент",
  perfect: "Результат к выбранной точке",
  "perfect-continuous": "Длительность к выбранной точке",
};
export function TimeLab({
  period,
  aspect,
  example,
}: {
  period: Period;
  aspect: Aspect;
  example: string;
}) {
  const [station, setStation] = useState<Period>(period);
  const [preview, setPreview] = useState(false);
  const correct = station === period;
  return (
    <section className="card time-lab">
      <div className="section-kicker">
        <Clock3 size={18} /> Схема времени
      </div>
      <h2>{aspectNames[aspect]}</h2>
      <p className="lab-example">{example}</p>
      <div
        className="lab-rail"
        data-station={station}
        data-aspect={aspect}
        aria-hidden="true"
      >
        <i className="lab-trail" />
        <i className="lab-marker" />
      </div>
      <div className="lab-stations">
        {timelineStations.map(([key, label]) => (
          <Button
            variant="ghost"
            type="button"
            key={key}
            aria-pressed={station === key}
            onClick={() => {
              setStation(key);
              setPreview(true);
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      <p className="lab-feedback" aria-live="polite">
        {preview
          ? correct
            ? "Верно, здесь точка отсчёта."
            : `Ищите точку отсчёта в самом примере. Правильный ориентир — ${timelineStations.find(([id]) => id === period)?.[1].toLowerCase()}.`
          : "Передвиньте маркер и проверьте, где находится точка отсчёта."}
      </p>
    </section>
  );
}

const didExamples = [
  { verb: "got", base: "get", object: "a message" },
  { verb: "went", base: "go", object: "home" },
  { verb: "saw", base: "see", object: "the train" },
  { verb: "bought", base: "buy", object: "the ticket" },
];
export function DidMagnet() {
  const [example, setExample] = useState(0);
  const [moved, setMoved] = useState(false);
  const current = didExamples[example];
  const { root, bind, drag, zone } = useDragGesture((_, target) => {
    if (target.dataset.drop === "did") setMoved(true);
    if (target.dataset.drop === "verb") setMoved(false);
  });
  return (
    <section className="card did-lab">
      <div className="section-kicker">
        <Magnet size={20} /> Мнемотехника в действии
      </div>
      <h2>Магнит DID</h2>
      <p>
        Перетащите жетон прошедшего времени с основного глагола на{" "}
        <strong>did</strong>. Можно также нажать на жетон.
      </p>
      <div className="did-controls" aria-label="Выбор примера">
        {didExamples.map((item, i) => (
          <Button
            type="button"
            variant="ghost"
            key={item.verb}
            aria-pressed={i === example}
            onClick={() => {
              setExample(i);
              setMoved(false);
            }}
          >
            {item.base} → {item.verb}
          </Button>
        ))}
      </div>
      <div className="did-board" ref={root}>
        <div
          className="did-station"
          data-drop="verb"
          data-active={zone === "verb"}
        >
          <span>Основной глагол</span>
          <strong lang="en" className="did-verb" key={moved ? "base" : "past"}>
            {moved ? current.base : current.verb}
          </strong>
          {!moved && (
            <button
              className="grammar-chip did-token"
              type="button"
              {...bind(0, "PAST", () => setMoved(true))}
            >
              <Grip size={15} /> PAST
            </button>
          )}
        </div>
        <ArrowRight className="did-arrow" size={24} aria-hidden="true" />
        <div
          className="did-station"
          data-drop="did"
          data-active={zone === "did"}
        >
          <span>Помощник в вопросе</span>
          <strong lang="en">did</strong>
          {moved ? (
            <button
              className="grammar-chip did-token"
              type="button"
              {...bind(0, "PAST", () => setMoved(false))}
            >
              <Grip size={15} /> PAST
            </button>
          ) : (
            <span className="did-target">Сюда жетон</span>
          )}
        </div>
        <DragPreview item={drag} />
      </div>
      <p className="did-output" aria-live="polite" lang="en">
        {moved ? (
          <>
            <Check size={20} /> Did he <mark>{current.base}</mark>{" "}
            {current.object}?
          </>
        ) : (
          <>
            He <mark>{current.verb}</mark> {current.object}.
          </>
        )}
      </p>
      <p>
        {moved
          ? "Did уже показывает прошедшее время, поэтому основному глаголу нужна базовая форма."
          : "В утверждении отметка прошлого находится на основном глаголе."}
      </p>
    </section>
  );
}
