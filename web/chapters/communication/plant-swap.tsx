"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./plant-swap.module.css";

export const chapter = {
  title: "На обмене растениями: too и enough",
  icon: "BookOpen", tag: "B1", lesson: "plant-swap", order: 28,
};
const art = "/art/plant-swap/";
const cues = [
  "The shelf is only eighteen centimetres wide.",
  "The small pot is fourteen centimetres across.",
  "There is one pot to fill.",
  "This corner gets very little light.",
] as const;

function MeasureBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const item = patterns[selected];
  if (!item || !cues[selected] || !("image" in item) || !item.image || typeof item.image !== "object"
    || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Сначала измерение, затем вывод</h2>
    <p>Переключите условие и прослушайте измерение, затем вывод. Заметьте, по какую сторону от enough стоит главное слово.</p>
    <div className={styles.controls} role="group" aria-label="Условие на обмене">
      {patterns.map((pattern, i) => <button type="button" key={pattern.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{pattern.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <Illustration src={item.image.src} alt={item.image.alt} caption={item.label} />
      <div><p><Speak text={cues[selected]} /></p><p><Speak text={item.example} /></p>
        <p><RichText text={item.explanation} /></p></div>
    </div>
  </section>;
}

function PlantPlan({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Объясните, какой горшок вы возьмёте</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик на английском</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Сверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется и не приносит XP.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="В оранжерее двое участников обмениваются черенками; рядом стоят два горшка разной ширины." />
    <section className="card">
      <h2>Сцена: поместится ли горшок на полку?</h2>
      <p>На обмене Лина отдаёт черенок. Ваша домашняя полка шириной 18 см. Большой горшок занимает 25 см, маленький — 14 см. Объясните, какой вариант подходит и почему.</p>
      <Illustration src={art + "booth.webp"} alt="Стойка обмена с двумя горшками, мерной лентой, пакетом грунта и черенком в воде." caption="На столе есть два горшка и одна порция грунта." />
      <dl className={styles.quick}>
        <div><dt>18 см против 25 см</dt><dd><Speak text="The shelf is too narrow to hold this pot." /></dd></div>
        <div><dt>18 см против 14 см</dt><dd><Speak text="The shelf is wide enough for the smaller pot." /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "fit-motion.webp"} motionSrc={art + "fit-motion.gif"} alt="Широкий горшок сменяется узким, который входит между двумя отметками." caption="Too narrow и wide enough описывают одну полку с разными горшками." />
    <Rule lesson={lesson} /><MeasureBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "mix-motion.webp"} motionSrc={art + "mix-motion.gif"} alt="Отметка количества поднимается до линии одной порции грунта." caption="Enough potting mix: мы сравниваем количество грунта, а не его качество." />
    <SelfCheck prompt="На полке достаточно ширины. Где поставить enough?" options={["The shelf is wide enough.", "The shelf is enough wide.", "The shelf is too wide."]} answer="The shelf is wide enough." why="Enough идёт сразу после прилагательного wide; too wide означало бы, что ширина мешает." />
    <DialoguePractice scenarioId="plant-swap" />
    <section className="card">
      <h2>Шесть выражений для обмена растениями</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><PlantPlan lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
