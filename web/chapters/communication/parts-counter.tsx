"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./parts-counter.module.css";

export const chapter = {
  title: "Радиорынок: another, other, the other и others",
  icon: "BookOpen", tag: "B1", lesson: "parts-counter", order: 31,
};
const art = "/art/parts-counter/";
const cues = [
  "I can get a spare from the box.",
  "This is the only size on the counter.",
  "There are exactly two belts here.",
  "These two are new, but not every belt is.",
] as const;

function PartsBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const item = patterns[selected];
  if (!item || !cues[selected] || !("image" in item) || !item.image || typeof item.image !== "object"
    || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Выберите ремень по ситуации</h2>
    <p>Выберите ситуацию, послушайте вводную реплику продавца и ответьте ему.</p>
    <div className={styles.controls} role="group" aria-label="Ремни, размеры и группы">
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

function AskForParts({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Попросите нужную деталь</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Под рыночным навесом продавец проверяет ремни для кассетного плеера." />
    <section className="card">
      <h2>Сцена: на столе два приводных ремня</h2>
      <p>В субботу вы приносите старый кассетный плеер на радиорынок. Первый ремень слишком свободный. На столе остался второй, а на полке есть коробка с другими размерами. От вашей фразы зависит, что продавец достанет.</p>
      <Illustration src={art + "station.webp"} alt="Открытый плеер и два ремня с бирками на рабочем прилавке." caption="Число на бирке относится к размеру ремня. Указание на второй ремень относится к известной паре." />
      <dl className={styles.quick}>
        <div><dt>Нужен любой ещё один</dt><dd><Speak text="Have you got another belt in this size?" /></dd></div>
        <div><dt>Нужен именно второй</dt><dd><Speak text="Could I try the other belt?" /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "choose-motion.webp"} motionSrc={art + "choose-motion.gif"} alt="Индикатор перемещается от одного проверенного ремня ко второму." caption="The other: если в известной паре проверили один предмет, можно указать на второй без перечисления размеров." />
    <Rule lesson={lesson} /><PartsBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "groups-motion.webp"} motionSrc={art + "groups-motion.gif"} alt="Жёлтый маркер сначала выделяет один ремень, затем остаток из трёх ремней." caption="The others: у нас был известный набор из четырёх деталей; остальные три остаются вместе." />
    <SelfCheck prompt="Вы уже проверили левый ремень. Как попросить именно правый?" options={["Have you got another size?", "Could I try the other belt?", "Could I try others belt?"]} answer="Could I try the other belt?" why="The other указывает на известный второй предмет. Others не ставится перед belt." />
    <DialoguePractice scenarioId="parts-counter" />
    <section className="card">
      <h2>Шесть выражений для прилавка</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><AskForParts lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
