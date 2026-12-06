"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./museum-source-check.module.css";

export const chapter = { title: "Музей: как пересказать историю и не выдать догадку за факт", icon: "Library", tag: "B1", lesson: "museum-source-check", order: 9 };

const art = "/art/museum-source-check/";
const sources = [
  { label: "Этикетка", voice: "According to the gallery label, the compass arrived in 1924.", hint: "Можно утверждать год поступления. О времени изготовления этикетка ничего не говорит." },
  { label: "Слова Маи", voice: "Maya told us that the donor was unknown.", hint: "В этой фразе us — те, кто слышал Маю. Имя дарителя не появилось." },
  { label: "Записка", voice: "The note says that it might have belonged to a pilot.", hint: "Возможно, компас принадлежал пилоту. Это не ответ на вопрос о дарителе." },
] as const;

/** Compare what each source supports before writing the narration. */
function SourceDesk() {
  const [selected, setSelected] = useState(0);
  return <section className="card">
    <h2>На что можно сослаться?</h2>
    <div role="group" aria-label="Выбрать источник" className={styles.sources}>
      {sources.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <div aria-live="polite"><Speak text={sources[selected].voice} /><p>{sources[selected].hint}</p></div>
  </section>;
}

/** Draft narration and compare it on this page; no draft leaves the device. */
function DraftNarration({ lesson }: { lesson: LessonData }) {
  const exercise = lesson.notes?.free;
  const id = useId();
  if (!exercise || !("example" in exercise)) return null;
  return <section className="card">
    <h2>Запишите текст для аудиогида</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="В тёмно-зелёном музейном зале подсвечен компас; рядом этикетка, записка и микрофон." />
    <section className="card">
      <h2>Сцена: одна минута до записи</h2>
      <p>Вы озвучиваете историю компаса. Рядом три источника, но только один называет год поступления. Помогите редактору не перепутать старого владельца, дарителя и сотрудницу музея.</p>
    </section>
    <Illustration src={art + "attribution.webp"} motionSrc={art + "attribution.gif"} alt="Подсветка проходит от этикетки через год 1924 к реплике диктора." caption="Сначала покажите, откуда взялся год; потом произнесите утверждение." />
    <Rule lesson={lesson} />
    <SourceDesk />
    <GrammarNotes lesson={lesson} />
    <section className="card">
      <h2>Четыре конструкции под микроскопом</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map(p =>
        "image" in p && p.image ? <details key={p.label} className={styles.tile}>
          <summary>{p.label}</summary>
          <img src={p.image.src} alt={p.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={p.example} /><p><RichText text={p.explanation} /></p>
        </details> : null
      )}</div>
    </section>
    <Illustration src={art + "certainty.webp"} motionSrc={art + "certainty.gif"} alt="Из записки версия о пилоте проходит в сценарий, сохраняя знак вопроса." caption="Когда переносите историю в аудиогид, перенесите и её неопределённость: might have." />
    <SelfCheck prompt="Вы хотите сказать, что Мая сообщила это именно вашей группе. Как?" options={["Maya said us that the donor was unknown.", "Maya told us that the donor was unknown.", "Maya told to us that the donor was unknown."]} answer="Maya told us that the donor was unknown." why="В этой конструкции told сразу принимает адресата us. С said адресат потребовал бы to." />
    <DialoguePractice scenarioId="museum-source-check" />
    <section className="card">
      <h2>Шесть выражений для аудиогида</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <DraftNarration lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
