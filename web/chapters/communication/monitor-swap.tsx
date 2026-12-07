"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./monitor-swap.module.css";

export const chapter = {
  title: "Монитор с рук: would rather и would prefer",
  icon: "BookOpen", tag: "B2", lesson: "monitor-swap", order: 25,
};
const art = "/art/monitor-swap/";

function MessageBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Кто выполняет действие?</h2>
    <p>Послушайте, как меняется конструкция, если действуете вы или человек напротив.</p>
    <div className={styles.controls} role="group" aria-label="Вариант предпочтения">
      {patterns.map((pattern, i) => <button type="button" key={pattern.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{pattern.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <Illustration src={current.image.src} alt={current.image.alt} caption={current.label} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function RelayDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Сформулируйте два предпочтения</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Свериться с критериями</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется, XP не начисляется.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Покупатель и продавец стоят по разные стороны тестового монитора." />
    <section className="card">
      <h2>Сцена: монитор на столе, покупать пока рано</h2>
      <p>Продавец предлагает сразу упаковать монитор. Вы хотите проверить его сами или попросить продавца снять видео. Назовите, кто будет действовать, и выразите предпочтение, не обещая оплату.</p>
      <Illustration src={art + "desk.webp"} alt="На стойке монитор с тестовым полем и внешний блок питания." caption="Уточните отдельно, входят ли подставка и питание, и когда можно провести тест." />
      <ul className={styles.transcript}>
        <li><strong>Действую я</strong><Speak text="I’d rather test it in person." /></li>
        <li><strong>Действуете вы</strong><Speak text="I’d rather you sent me a video first." /></li>
      </ul>
    </section>
    <Illustration src={art + "switch-actor.webp"} motionSrc={art + "switch-actor.gif"} alt="Фиолетовый маркер переходит от покупателя к продавцу, меняя исполнителя действия." caption="I test → you send: смена исполнителя меняет форму после rather." />
    <Rule lesson={lesson} /><MessageBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "pixel-check.webp"} motionSrc={art + "pixel-check.gif"} alt="Цвет тестового поля меняется, тёмная точка остаётся на том же месте." caption="Предпочтение не подтверждает причину дефекта. Проверьте точку на нескольких фонах, прежде чем принимать решение." />
    <SelfCheck prompt="Кто должен прислать видео в I’d rather you sent me a video first?"
      options={["Собеседник; ролик пока только просят.", "Говорящий; ролик уже записан.", "Никто; это сообщение о прошлой покупке."]}
      answer="Собеседник; ролик пока только просят."
      why="Действие относится к you. Sent здесь обозначает предпочтение на будущее, а не факт из прошлого." />
    <DialoguePractice scenarioId="monitor-swap" />
    <section className="card">
      <h2>Шесть выражений для проверки монитора</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><RelayDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
