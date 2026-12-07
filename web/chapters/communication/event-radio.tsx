"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./event-radio.module.css";

export const chapter = {
  title: "Рация на фестивале: передаём просьбы и инструкции",
  icon: "BookOpen", tag: "B1", lesson: "event-radio", order: 24,
};
const art = "/art/event-radio/";

function MessageBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Переключите задачу сообщения</h2>
    <p>Послушайте, как меняется фраза, когда вы передаёте действие или только сообщаете факт.</p>
    <div className={styles.controls} role="group" aria-label="Тип сообщения по рации">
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
    <h2>Передайте две реплики коллеге</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Две палатки и рация между главным и закрытым боковым входами фестиваля." />
    <section className="card">
      <h2>Сцена: громкая музыка, короткое сообщение</h2>
      <p>До открытия фестиваля десять минут. Мина передаёт по рации, что делать с браслетами и какой вход не трогать. Бен слышит отдельные слова. Вам нужно повторить смысл, не перепутав просьбу с обязательной инструкцией.</p>
      <Illustration src={art + "desk.webp"} alt="Волонтёры у палатки с рациями и коробкой браслетов." caption="Браслеты нужно отнести к главному входу; боковой пока не открывают." />
      <ul className={styles.transcript}>
        <li><strong>Бену: просьба</strong><Speak text="Ben, could you bring the wristbands, please?" /></li>
        <li><strong>Команде: ограничение</strong><Speak text="Don’t open the side entrance." /></li>
      </ul>
    </section>
    <Illustration src={art + "relay.webp"} motionSrc={art + "relay.gif"} alt="Браслет движется от рации Мины к Бену; подпись показывает, кому адресована просьба." caption="Мина → Бен → принести браслеты. Передаём адресата и действие." />
    <Rule lesson={lesson} /><MessageBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "keep-not.webp"} motionSrc={art + "keep-not.gif"} alt="Маркер передаёт сообщение к закрытым воротам; слово NOT остаётся выделенным." caption="Не теряйте not: told us not to open — именно не открывать." />
    <SelfCheck prompt="Что известно из Mina asked Ben to bring the wristbands?"
      options={["Бен получил просьбу, коробка может быть ещё на месте.", "Коробку уже принесли.", "Бен попросил Мину принести коробку."]}
      answer="Бен получил просьбу, коробка может быть ещё на месте."
      why="Фраза сообщает о просьбе. Для подтверждения результата потребуется другая реплика, например Ben has brought the wristbands." />
    <DialoguePractice scenarioId="event-radio" />
    <section className="card">
      <h2>Шесть выражений волонтёра</h2>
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
