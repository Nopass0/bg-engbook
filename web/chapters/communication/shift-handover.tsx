"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Compare, Cover, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./shift-handover.module.css";

export const chapter = { title: "Передача смены: готово, в ожидании, кто дальше", icon: "ClipboardList", tag: "B1", lesson: "shift-handover", order: 5 };
const art = "/art/shift-handover/";

function Sequence({ name, alt, caption }: {
  name: "status" | "transfer"; alt: string; caption: string;
}) {
  return <figure className={styles.scene}>
    <picture>
      <source srcSet={art + name + ".gif"} media="(prefers-reduced-motion: no-preference)" type="image/gif" />
      <img src={art + name + ".webp"} alt={alt} width={720} height={320} loading="lazy" />
    </picture>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function CompareStatus() {
  const [selected, setSelected] = useState(0);
  const choices = [
    { label: "Готово", phrase: "I’ve already logged the issue.", note: "В журнале есть запись, но это не говорит о ремонте." },
    { label: "Пока нет ответа", phrase: "Support hasn’t replied yet.", note: "Нейтральный статус: ответа к этой минуте нет." },
    { label: "Ответ просрочен", phrase: "They still haven’t replied.", note: "Здесь подчеркиваем, что ждали ответ раньше." },
  ];
  return <section className="card">
    <h2>Что именно поменялось к шести?</h2>
    <div className={styles.switches} role="group" aria-label="Статус передачи смены">
      {choices.map((choice, index) => <button key={choice.label} type="button"
        aria-pressed={selected === index} onClick={() => setSelected(index)}>{choice.label}</button>)}
    </div>
    <div aria-live="polite"><Speak text={choices[selected].phrase} /><p>{choices[selected].note}</p></div>
  </section>;
}

/** An optional private comparison exercise: neither draft nor result is sent. */
function CompareHandoverMessage({ lesson }: { lesson: LessonData }) {
  const exercise = lesson.notes?.free;
  const draftId = useId();
  if (!exercise || !("example" in exercise)) return null;
  return <section className="card">
    <h2>Передайте смену в трёх строках</h2>
    <RichText text={exercise.prompt} />
    <label htmlFor={draftId}>Ваш черновик</label>
    <textarea id={draftId} className={styles.draft} lang="en" rows={4} maxLength={600} />
    <details>
      <summary>Сравнить со своим ответом</summary>
      <p><RichText text={exercise.criteria} /></p>
      <Speak text={exercise.example} />
    </details>
    <p>Самопроверка: текст не отправляется, баллы не начисляются.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{(lesson)=><>
    <Cover lesson={lesson} image={art+"cover.webp"} alt="Вечерняя стойка магазина, часы показывают шесть. Слева пересчитанные остатки, справа открытая заявка 18." />
    <section className="card">
      <h2>Сцена: вечерняя смена принимает магазин</h2>
      <p>Остатки уже пересчитаны. Терминал ещё не работает. Коллеге нужно знать, что не делать повторно, какой ответ пока не пришёл и кто займётся заявкой 18 до семи.</p>
    </section>
    <Sequence name="status" alt="Галочка появляется у пересчёта, а заявка 18 остаётся открытой." caption="Запись о неисправности не равна ремонту. Отметьте завершение только у той задачи, которую действительно сделали." />
    <Rule lesson={lesson} />
    <CompareStatus />
    <GrammarNotes lesson={lesson} />
    <section className="card">
      <h2>Разберите конструкцию</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map(p =>
        "image" in p && p.image ? <details key={p.label} className={styles.tile}>
          <summary>{p.label}</summary>
          <img src={p.image.src} alt={p.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={p.example} />
        </details> : null
      )}</div>
    </section>
    <Compare title="Запись, ожидание и ответственность" items={[
      {label:"Запись создана",example:"I’ve already logged the issue.",hint:"Не повторяем регистрацию заявки."},
      {label:"Действие не завершено",example:"They haven’t fixed it yet.",hint:"Терминал нельзя считать рабочим."},
      {label:"Назначьте следующий шаг",example:"Could you follow up on ticket 18 before seven?",hint:"Ответственный подтверждает, что берёт задачу."},
    ]} />
    <Sequence name="transfer" alt="Заявка 18 передаётся Алексу; затем около его имени появляется отметка подтверждения и срок." caption="Просьба ещё не подтверждение. Запишите имя и срок только после ответа коллеги." />
    <SelfCheck prompt="Ответ обещали к пяти, но сейчас шесть. Что точнее?" options={["They still haven’t replied.","They’ve already replied.","I’ve fixed the card reader."]} answer="They still haven’t replied." why="Still подчёркивает, что срок прошёл, а ответа пока нет; фраза ничего не утверждает о ремонте." />
    <DialoguePractice scenarioId="shift-handover" />
    <section className="card">
      <h2>Шесть рабочих выражений</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word=>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <CompareHandoverMessage lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
