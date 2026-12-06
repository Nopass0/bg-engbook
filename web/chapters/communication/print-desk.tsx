"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./print-desk.module.css";

export const chapter = { title: "У принтера: если…, сделайте…", icon: "BookOpen", tag: "A2+", lesson: "print-desk", order: 18 };
const art = "/art/print-desk/";

function InstructionBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Как построить инструкцию?</h2>
    <div className={styles.controls} role="group" aria-label="Порядок частей инструкции">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function PrintDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите два шага для друга</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Проверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется, XP не начисляется.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="У окна библиотеки стоят монитор с макетами страниц и принтер; на столе лежит памятка." />
    <section className="card"><h2>Сцена: на экране две страницы вместо четырёх</h2>
      <p>Лии нужна памятка к встрече. Помогите проверить диапазон и выбрать следующий шаг по тому, что видно на экране. Не предлагайте повторно отправлять весь файл вслепую.</p>
      <Illustration src={art + "desk.webp"} alt="Рядом с экраном, где видны две страницы, лежит оригинал на четыре." caption="Подсказка: число листов и число страниц не обязательно одинаково." />
    </section>
    <Illustration src={art + "gate-shift.webp"} motionSrc={art + "gate-shift.gif"} alt="Каждая из четырёх страниц подсвечивается, затем стрелка ведёт к кнопке пробной печати." caption="Условие задаёт момент действия. Если экран показывает четыре страницы, можно сделать пробный лист." />
    <Rule lesson={lesson} />
    <InstructionBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "order-shift.webp"} motionSrc={art + "order-shift.gif"} alt="Карточки шага и условия меняются местами, запятая пропадает, когда условие стоит в конце." caption="Поменялся порядок, но не инструкция. Запятая нужна после начальной части с if." />
    <SelfCheck prompt="Нужно вежливо позвать сотрудника, только если лоток пуст. Как сказать?"
      options={["If the tray is empty, please ask a member of staff.", "If the tray is empty, please to ask a member of staff.", "If the tray will be empty, please ask a member of staff."]}
      answer="If the tray is empty, please ask a member of staff." why="Для простого условия нужны is, а после please даём указание с ask без to." />
    <DialoguePractice scenarioId="print-desk" />
    <section className="card">
      <h2>Шесть выражений для печати</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><PrintDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
