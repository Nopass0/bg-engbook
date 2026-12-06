"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Compare, Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./clinic-appointment.module.css";

export const chapter = { title: "Регистратура: перенести запись и подтвердить время", icon: "CalendarDays", tag: "A2", lesson: "clinic-appointment", order: 8 };
const art = "/art/clinic-appointment/";

function Sequence({ name, alt, caption }: {
  name: "calendar" | "readback"; alt: string; caption: string;
}) {
  return <Illustration src={art + name + ".webp"} motionSrc={art + name + ".gif"} alt={alt} caption={caption} />;
}

function CompareBooking() {
  const [selected, setSelected] = useState(0);
  const choices = [
    { label: "Старая запись", phrase: "I have an appointment on Tuesday at nine.", note: "Сэм ищет вторник и время, которое уже записано." },
    { label: "Предложение", phrase: "Could I move it to Thursday afternoon?", note: "Это запрос, пока не новая запись." },
    { label: "Повтор дня и времени", phrase: "Just to confirm, I’m coming in on Thursday at half past three.", note: "После согласия повторяем оба поля. Если речь о второй половине дня, это 15:30." },
  ];
  return <section className="card">
    <h2>На каком шаге вы сейчас?</h2>
    <div className={styles.switches} role="group" aria-label="Шаг переноса записи">
      {choices.map((choice, index) => <button key={choice.label} type="button"
        aria-pressed={selected === index} onClick={() => setSelected(index)}>{choice.label}</button>)}
    </div>
    <div aria-live="polite"><Speak text={choices[selected].phrase} /><p>{choices[selected].note}</p></div>
  </section>;
}

/** An optional private comparison exercise: neither draft nor result is sent. */
function CompareConfirmation({ lesson }: { lesson: LessonData }) {
  const exercise = lesson.notes?.free;
  const draftId = useId();
  if (!exercise || !("example" in exercise)) return null;
  return <section className="card">
    <h2>Напишите, как вы перенесёте запись</h2>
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
    <Cover lesson={lesson} image={art+"cover.webp"} alt="Стойка Maple Clinic; рядом два календарных дня, вторник 09:00 и четверг 15:30." />
    <section className="card">
      <h2>Сцена: звонок в регистратуру</h2>
      <p>Запись стоит на вторник в девять, но вы не можете прийти. Нужен четверг после обеда. Не отменяйте исходную запись по ошибке и повторите согласованный день и время.</p>
    </section>
    <Sequence name="calendar" alt="Карточка вторника в 09:00 перемещается на свободный четверг в 15:30." caption="Перенос: выбираем другое время. Отмена: запись исчезает без замены." />
    <Rule lesson={lesson} />
    <CompareBooking />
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
    <Compare title="Просьба, предложение, подтверждение" items={[
      {label:"Найдите запись",example:"I have an appointment on Tuesday at nine.",hint:"Собеседник узнаёт, какой визит нужно изменить."},
      {label:"Попросите перенос",example:"Could I reschedule my appointment?",hint:"После Could I нет to. Не путайте cancel и reschedule."},
      {label:"Уточните время",example:"Do you mean three thirty in the afternoon?",hint:"Three thirty без контекста не сообщает, утро это или день."},
    ]} />
    <Sequence name="readback" alt="У предложенного четверга появляется подтверждение только после ответа регистратуры." caption="Предложение ещё не запись. Когда сотрудник оформит перенос, перечитайте день и время." />
    <SelfCheck prompt="Вам предложили Thursday at half past three. Как уточнить, что это 15:30?" options={["Do you mean three thirty in the afternoon?", "Could you cancel it?", "Is that on Tuesday?"]} answer="Do you mean three thirty in the afternoon?" why="In the afternoon снимает двусмысленность, не меняя предложенный день." />
    <DialoguePractice scenarioId="clinic-appointment" />
    <section className="card">
      <h2>Шесть выражений для звонка</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word=>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <CompareConfirmation lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
