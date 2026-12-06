"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./library-renewal.module.css";

export const chapter = { title: "В библиотеке: продлить книгу и не пропустить срок", icon: "BookOpen", tag: "A2", lesson: "library-renewal", order: 13 };
const art = "/art/library-renewal/";
const choices = [
  { label: "Крайняя точка: by", voice: "Return it by Friday.", image: "by", alt: "Возврат допускается раньше пятницы или в саму пятницу.", note: "Это один акт возврата. Книга может оказаться у библиотекаря в среду." },
  { label: "До границы: until", voice: "You can keep it until Friday.", image: "until", alt: "Непрерывная полоса показывает, как долго книга у читателя.", note: "Здесь состояние (книга у вас) длится до указанного дня." },
  { label: "Длина: for", voice: "You can borrow it for two weeks.", image: "duration", alt: "Выделены две недели без названной даты.", note: "Чтобы найти конечную дату, нужно знать, с какого дня отсчитывать." },
  { label: "День на квитанции: on", voice: "The book is due on Friday.", image: "due", alt: "На квитанции выделено слово Friday.", note: "Это дата возврата на квитанции, не обещание прийти только в этот день." },
] as const;

function LoanBoard() {
  const [selected, setSelected] = useState(0);
  const current = choices[selected];
  return <section className="card">
    <h2>Разберите квитанцию: точка, полоса или длина?</h2>
    <div role="group" aria-label="О чём говорится в квитанции" className={styles.controls}>
      {choices.map((choice, i) => <button type="button" key={choice.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{choice.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={art + current.image + ".webp"} alt={current.alt} width={720} height={320} />
      <div><Speak text={current.voice} /><p>{current.note}</p></div>
    </div>
  </section>;
}

function LoanDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите короткое сообщение библиотекарю</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Вечерняя библиотека, книга на стойке и квитанция с датой пятницы." />
    <section className="card">
      <h2>Сцена: книга нужна на выходных</h2>
      <p>Срок выдачи путеводителя истекает в пятницу. Вы хотите подержать его до вторника. Научитесь спрашивать о продлении, отличать срок возврата от длительности выдачи и подтверждать точный час.</p>
    </section>
    <Illustration src={art + "return.webp"} motionSrc={art + "return.gif"} alt="Книга перемещается между возможными днями сдачи; пятница остаётся границей." caption="Return by Friday: книга может вернуться в разные дни, но крайний срок остаётся в пятницу." />
    <Rule lesson={lesson} />
    <LoanBoard />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "renewal.webp"} motionSrc={art + "renewal.gif"} alt="На квитанции старый срок зачёркивается и появляется новый: вторник, 18:00." caption="Попросить на неделю дольше и подтвердить новую дату — разные действия. Доверяйте обновлённой квитанции." />
    <SelfCheck prompt="Можно сдать книгу в среду. В пятницу стойка закрывается в шесть. Что означает указание?"
      options={["Return it until six on Friday.", "Return it by six on Friday.", "Keep it for Friday."]}
      answer="Return it by six on Friday." why="By six — не позднее шести. Раньше тоже можно. Until подходит к длительному keep, не к этому сроку возврата." />
    <DialoguePractice scenarioId="library-renewal" />
    <section className="card">
      <h2>Шесть выражений для разговора в библиотеке</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <LoanDraft lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
