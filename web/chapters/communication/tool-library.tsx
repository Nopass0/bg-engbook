"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./tool-library.module.css";

export const chapter = { title: "В библиотеке инструментов: borrow, lend и return", icon: "BookOpen", tag: "A2+", lesson: "tool-library", order: 21 };
const art = "/art/tool-library/";

function TransferBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Кто действует?</h2>
    <div className={styles.controls} role="group" aria-label="Направление передачи">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function LoanDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Запишите просьбу и срок возврата</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="В библиотеке инструментов волонтёр у стойки выдачи стоит напротив посетителя. На полках лежат дрели и инструментальные ящики." />
    <section className="card"><h2>Сцена: вам нужна дрель до вечера</h2>
      <p>В садовом домике нужно закрепить одну полку. Покупать дрель ради этого не хочется: у соседей есть прокат. Спросите, можно ли взять дрель, и договоритесь, куда и когда вернуть её.</p>
      <Illustration src={art + "counter.webp"} alt="У стойки выдачи рядом лежат дрель, лист учёта и табличка с часами работы." caption="Прежде чем взять инструмент, уточните наличие, срок и место возврата." />
    </section>
    <Illustration src={art + "handoff.webp"} motionSrc={art + "handoff.gif"} alt="Библиотека передаёт дрель посетителю, стрелка идёт слева направо." caption="Одна передача: кто даёт — lends, кто берёт — borrows." />
    <Rule lesson={lesson} />
    <TransferBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "return.webp"} motionSrc={art + "return.gif"} alt="Дрель движется обратно от посетителя к стойке возврата. Часы показывают шесть вечера." caption="Когда инструмент возвращают, меняется направление: I’ll return it to the desk by six." />
    <SelfCheck prompt="Просьба к соседке дать свою дрель: какой глагол ставим после Could you?"
      options={["borrow", "lend", "return"]} answer="lend"
      why="Подлежащее you — соседка, которая даёт. Если она сама берёт инструмент у другого человека, используйте borrow … for me." />
    <DialoguePractice scenarioId="tool-library" />
    <section className="card">
      <h2>Шесть слов для проката</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><LoanDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
