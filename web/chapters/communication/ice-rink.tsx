"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./ice-rink.module.css";

export const chapter = {
  title: "Прокат на катке: as … as и not as … as",
  icon: "BookOpen", tag: "A2", lesson: "ice-rink", order: 32,
};
const art = "/art/ice-rink/";
const cues = [
  ["Вес", "Both pairs weigh the same."],
  ["Жёсткость", "The blue boot bends more easily."],
  ["Шнуровка", "Watch how easily the laces slide."],
  ["Место внутри", "There’s the same amount of room in both boots."],
] as const;

function FitBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const item = lesson.notes?.patterns?.[selected];
  if (!item || !cues[selected] || !("image" in item) || !item.image
    || typeof item.image !== "object" || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Одна пара, четыре способа сравнить</h2>
    <p>Выберите, что вы заметили. Мина назовёт факт, а вы услышите, как сравнить по нему две пары.</p>
    <div className={styles.controls} role="group" aria-label="Что сравниваем?">
      {cues.map(([label], i) => <button type="button" key={label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <Illustration src={item.image.src} alt={item.image.alt} caption={item.label} />
      <div><p><Speak text={cues[selected][1]} /></p><p><Speak text={item.example} /></p>
        <p><RichText text={item.explanation} /></p></div>
    </div>
  </section>;
}

function RentalNote({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Перенесите сравнение на ролики</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="У стойки проката катка стоят синие и графитовые коньки, за стеклом виден лёд." />
    <section className="card">
      <h2>Один размер не значит одинаковая посадка</h2>
      <p>На катке вы примеряете две пары одного размера. Мина из проката спрашивает, как они сидят. Достаточно назвать один признак и пару, с которой сравниваете. Вес совпадает, а жёсткость отличается.</p>
      <Illustration src={art + "station.webp"} alt="Синие и графитовые коньки лежат на скамейке перед бортиком." caption="Сначала посмотрите, что сравнивается: вес, жёсткость или место в ботинке." />
      <dl className={styles.quick}>
        <div><dt>Вес одинаковый</dt><dd><Speak text="The blue skates are as light as the black ones." /></dd></div>
        <div><dt>Синие менее жёсткие</dt><dd><Speak text="The blue skates aren’t as stiff as the black ones." /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "balance-motion.webp"} motionSrc={art + "balance-motion.gif"} alt="Стрелки двух весов сходятся к одной отметке." caption="Одинаковый вес: as light as. Это ничего не говорит о жёсткости." />
    <Rule lesson={lesson} /><FitBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "bend-motion.webp"} motionSrc={art + "bend-motion.gif"} alt="На двух дугах маркеры останавливаются в разных положениях." caption="Синий ботинок сгибается дальше при таком же нажатии. Он не такой жёсткий: not as stiff as." />
    <SelfCheck prompt="Синие менее жёсткие. Как сказать это, сохранив порядок пар?" options={["The blue ones are as stiff as the black ones.", "The blue ones aren’t as stiff as the black ones.", "The black ones aren’t as stiff as the blue ones."]} answer="The blue ones aren’t as stiff as the black ones." why="Сначала идёт пара, у которой степень этого свойства меньше: blue." />
    <DialoguePractice scenarioId="ice-rink" />
    <section className="card">
      <h2>Шесть слов и выражений у борта</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><RentalNote lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
