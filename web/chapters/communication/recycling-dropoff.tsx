"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./recycling-dropoff.module.css";

export const chapter = {
  title: "В пункте переработки: Would you mind…?",
  icon: "BookOpen", tag: "B1", lesson: "recycling-dropoff", order: 26,
};
const art = "/art/recycling-dropoff/";

function PermissionBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const item = patterns[selected];
  if (!item || !("image" in item) || !item.image || typeof item.image !== "object"
    || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Кто действует, и что разрешено?</h2>
    <p>Переключите намерение: действие сотрудника, ваше действие или ответ сотрудника.</p>
    <div className={styles.controls} role="group" aria-label="Намерение у стойки">
      {patterns.map((pattern, i) => <button type="button" key={pattern.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{pattern.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <Illustration src={item.image.src} alt={item.image.alt} caption={item.label} />
      <div><Speak text={item.example} /><p><RichText text={item.explanation} /></p></div>
    </div>
  </section>;
}

function RoleDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите реплики за обе стороны</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик на английском</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Сверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик никуда не отправляется и не приносит XP.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Посетитель с коробкой подходит к стойке пункта приёма; за ней видны два подписанных отсека." />
    <section className="card">
      <h2>Сцена: открытый отсек не означает, что туда можно класть всё</h2>
      <p>У стойки вы хотите попросить сотрудника показать отсек для картона. Потом спросите, можно ли самому оставить коробку в указанном месте. Эти две просьбы похожи по тону, но действие выполняют разные люди.</p>
      <Illustration src={art + "yard.webp"} alt="Картонный отсек у стойки и отдельная площадка для смешанных материалов; между ними есть проход." caption="Это вымышленный пункт. В реальном месте сверяйте список материалов и уточняйте у сотрудника." />
      <dl className={styles.quick}>
        <div><dt>Показывает сотрудник</dt><dd><Speak text="Would you mind showing me the cardboard bay?" /></dd></div>
        <div><dt>Коробку оставляю я</dt><dd><Speak text="Would you mind if I left the box here?" /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "actor-route.webp"} motionSrc={art + "actor-route.gif"}
      alt="Движущийся маркер показывает сначала сотрудника с указателем, затем посетителя, который держит коробку."
      caption="Сначала выберите исполнителя. Сотрудник показывает: showing. Я оставляю: if I left." />
    <Rule lesson={lesson} /><PermissionBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "open-gate.webp"} motionSrc={art + "open-gate.gif"}
      alt="Знак ожидания у прохода сменяется понятным сигналом разрешения после ответа сотрудника."
      caption="No, not at all отвечает на вопрос о возражении. Go ahead явно подтверждает разрешение." />
    <SelfCheck prompt="Сотрудник отвечает No, not at all. Go ahead на Would you mind if I moved the box? Что делать?"
      options={["Можно передвинуть коробку.", "Предложение отклонили.", "Сотрудник сам перенесёт коробку."]}
      answer="Можно передвинуть коробку."
      why="No здесь значит «Я не против». Go ahead прямо разрешает действие, о котором вы спросили." />
    <DialoguePractice scenarioId="recycling-dropoff" />
    <section className="card">
      <h2>Шесть выражений для разговора у стойки</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><RoleDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
