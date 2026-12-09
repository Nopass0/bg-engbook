"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./gallery-opening.module.css";

export const chapter = {
  title: "Перед открытием выставки: Having checked…",
  icon: "BookOpen", tag: "B2", lesson: "gallery-opening", order: 33,
};
const art = "/art/gallery-opening/";
const lenses = ["Порядок", "Одновременно", "Один человек", "Два человека"] as const;

function ReadingDesk({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const pattern = lesson.notes?.patterns?.[selected];
  return <section className="card">
    <h2>Что говорится в записи?</h2>
    <p>Выберите, на что хотите обратить внимание: время действия или исполнителя.</p>
    <div className={styles.controls} role="group" aria-label="Разобрать запись">
      {lenses.map((lens, i) => <button type="button" key={lens} aria-pressed={i === selected} onClick={() => setSelected(i)}>{lens}</button>)}
    </div>
    {pattern && "image" in pattern && pattern.image && <div className={styles.readout} aria-live="polite">
      <Illustration src={pattern.image.src} alt={pattern.image.alt} caption={pattern.label} />
      <div><p><Speak text={pattern.example} /></p><p><RichText text={pattern.explanation} /></p></div>
    </div>}
  </section>;
}

function HandoverNote({ lesson }: { lesson: LessonData }) {
  const id = useId();
  const prompt = lesson.notes?.free;
  if (!prompt || !("example" in prompt)) return null;
  return <section className="card">
    <h2>Оставьте запись следующей смене</h2>
    <p><RichText text={prompt.prompt} /></p>
    <label htmlFor={id}>Ваш черновик на английском</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Сверить по критериям</summary>
      <p><RichText text={prompt.criteria} /></p><Speak text={prompt.example} />
    </details>
    <p>Текст остаётся в поле. Эта самопроверка не отправляет ответ и не начисляет XP.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Вечерний выставочный зал с двумя гравюрами, ящиком и рабочей лампой." />
    <section className="card">
      <h2>До открытия осталось двадцать минут</h2>
      <p>Справа на стене свободное место для второй гравюры. Майя спрашивает, можно ли её вывешивать. У вас на столе две карточки: «список уже сверили» и «на рамке царапина». В заметке важно не только когда, но и кто что сделал.</p>
      <Illustration src={art + "station.webp"} alt="На рабочем столе лежат проверенный список, карточка состояния и рамка с отмеченным углом." caption="Сверка списка не заменяет проверку состояния работы." />
      <dl className={styles.quick}>
        <div><dt>Оба действия сделали вы</dt><dd><Speak text="Having checked the loan list, I signed the condition sheet." /></dd></div>
        <div><dt>Первое действие сделал другой человек</dt><dd><Speak text="After Maya checked the seal, I opened the crate." /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "sequence-motion.webp"} motionSrc={art + "sequence-motion.gif"} alt="Галочка проверки появляется до маркера подписи." caption="Первое действие закончилось раньше. Having checked показывает это одним оборотом." />
    <Rule lesson={lesson} /><ReadingDesk lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "handoff-motion.webp"} motionSrc={art + "handoff-motion.gif"} alt="Маркер работы переходит между двумя цветными линиями исполнителей." caption="Исполнитель меняется: используйте After Maya …, I … вместо общего having." />
    <SelfCheck prompt="Ли проверил рамку, после этого вы закрыли ящик. Как сказать это без смены ролей?"
      options={["Having checked the frame, I closed the crate.", "After Lee checked the frame, I closed the crate.", "Having closed the crate, Lee checked the frame."]}
      answer="After Lee checked the frame, I closed the crate."
      why="После After назван Ли. Во второй части I показывает, кто закрыл ящик." />
    <DialoguePractice scenarioId="gallery-opening" />
    <section className="card">
      <h2>Шесть выражений для передачи смены</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null)}</div>
    </section>
    <MemoryDeck lesson={lesson} /><HandoverNote lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
