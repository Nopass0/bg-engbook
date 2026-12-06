"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./rehearsal-habits.module.css";

export const chapter = { title: "Репетиция группы: что было привычкой и к чему ещё привыкаешь", icon: "Music2", tag: "B1", lesson: "rehearsal-habits", order: 10 };

const art = "/art/rehearsal-habits/";
const modes = [
  { label: "Раньше", voice: "I used to rehearse without a click.", hint: "Это прежняя привычка. Сейчас группа использует клик." },
  { label: "Уже привычно", voice: "I’m used to playing to a click now.", hint: "Пульс метронома уже знаком. После be used to идёт playing." },
  { label: "Ещё привыкаю", voice: "I’m getting used to starting after four clicks.", hint: "Работа ещё идёт: старт после четвёртого щелчка пока требует внимания." },
] as const;

/** Compare the three time perspectives before choosing a rehearsal response. */
function HabitMonitor() {
  const [selected, setSelected] = useState(0);
  return <section className="card">
    <h2>Сделайте три проверки на пульте</h2>
    <div role="group" aria-label="Выбрать стадию привыкания" className={styles.sources}>
      {modes.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <div aria-live="polite"><Speak text={modes[selected].voice} /><p>{modes[selected].hint}</p></div>
  </section>;
}

/** Draft narration and compare it on this page; no draft leaves the device. */
function DraftRehearsal({ lesson }: { lesson: LessonData }) {
  const exercise = lesson.notes?.free;
  const id = useId();
  if (!exercise || !("example" in exercise)) return null;
  return <section className="card">
    <h2>Напишите короткий план группе</h2>
    <p><RichText text={exercise.prompt} /></p>
    <label htmlFor={id}>Ваш черновик</label>
    <textarea id={id} className={styles.draft} rows={4} maxLength={650} lang="en" />
    <details>
      <summary>Сравнить с образцом</summary>
      <p><RichText text={exercise.criteria} /></p>
      <Speak text={exercise.example} />
    </details>
    <p>Самопроверка: черновик не отправляется, XP не начисляется.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Гитара, метроном и четыре доли отсчёта в ночной репетиционной студии." />
    <section className="card">
      <h2>Сцена: десять минут до конца репетиции</h2>
      <p>Группа уже играет под клик. Вы не сразу вступаете после отсчёта. Объясните разницу: раньше репетировали иначе, сейчас клик знаком, а начало ещё надо освоить.</p>
    </section>
    <Illustration src={art + "timeline.webp"} motionSrc={art + "timeline.gif"} alt="Три клетки на шкале: прошлый способ, знакомый клик, освоение нового вступления." caption="Каждая клетка передаёт свой смысл. Не меняйте форму только потому, что везде есть used to." />
    <Rule lesson={lesson} />
    <HabitMonitor />
    <GrammarNotes lesson={lesson} />
    <section className="card">
      <h2>Четыре конструкции на микшере</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map(p =>
        "image" in p && p.image ? <details key={p.label} className={styles.tile}>
          <summary>{p.label}</summary>
          <img src={p.image.src} alt={p.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={p.example} /><p><RichText text={p.explanation} /></p>
        </details> : null
      )}</div>
    </section>
    <Illustration src={art + "entrance.webp"} motionSrc={art + "entrance.gif"} alt="Лампы отсчитывают четыре доли, затем лента вступления начинается после последней." caption="Вступление начинается после четырёх долей. Getting used to описывает, как вы к нему привыкаете." />
    <SelfCheck prompt="К самому клику уже привыкли, а вступление пока осваиваете. Что относится именно к вступлению?" options={["I used to start after four clicks.", "I’m getting used to starting after four clicks.", "I’m getting used to start after four clicks."]} answer="I’m getting used to starting after four clicks." why="Getting used to описывает процесс, а to здесь предлог: дальше starting, не start." />
    <DialoguePractice scenarioId="rehearsal-habits" />
    <section className="card">
      <h2>Шесть выражений с репетиции</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <DraftRehearsal lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
