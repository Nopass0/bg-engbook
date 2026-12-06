"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./photo-walk.module.css";

export const chapter = { title: "Фотопрогулка: «немного» или «почти нет»?", icon: "BookOpen", tag: "B1", lesson: "photo-walk", order: 16 };
const art = "/art/photo-walk/";

function StockBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Запас тот же, меняется задача</h2>
    <div className={styles.controls} role="group" aria-label="Оценка запаса">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function PhotoDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите организатору</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Фотографы собираются у реки на закате, рядом камера на штативе." />
    <section className="card"><h2>Сцена: последний кадр у реки</h2>
      <p>Восемь человек, две запасные батареи и десять минут света. Сравните, как этот запас звучит для одного общего кадра и для долгой прогулки.</p>
    </section>
    <Illustration src={art + "count-shift.webp"} motionSrc={art + "count-shift.gif"} alt="Две батареи не меняются, но число мест в плане увеличивается с одного до восьми." caption="A few или few: количество то же, меняется то, сколько нужно для плана." />
    <Rule lesson={lesson} />
    <StockBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "light-shift.webp"} motionSrc={art + "light-shift.gif"} alt="Сравниваются один короткий кадр и длинный маршрут при одинаковой полоске света." caption="A little daylight не обещает, что света хватит на длинный маршрут." />
    <SelfCheck prompt="Запаса света хватит на один короткий кадр. Как сообщить, что свет ещё есть?"
      options={["We have a few daylight left.", "We have a little daylight left.", "We have little daylight for the long walk."]}
      answer="We have a little daylight left." why="Daylight не считают поштучно. A little подчёркивает, что ещё есть небольшой запас." />
    <DialoguePractice scenarioId="photo-walk" />
    <section className="card">
      <h2>Шесть выражений для фотопрогулки</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><PhotoDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
