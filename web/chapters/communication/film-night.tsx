"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./film-night.module.css";

export const chapter = { title: "Киновечер: кого выбрать, а о ком уточнить?", icon: "BookOpen", tag: "B1–B2", lesson: "film-night", order: 17 };
const art = "/art/film-night/";

function StockBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Какую роль играет уточнение?</h2>
    <div className={styles.controls} role="group" aria-label="Роль уточнения">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function FilmDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите сообщение о показе</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="У кассы маленького кинотеатра две афиши, над входом светится вывеска." />
    <section className="card"><h2>Сцена: две афиши и один нужный показ</h2>
      <p>На двух показах одно время начала, но субтитры есть только у одного. Найдите сеанс по признаку, а затем сообщите группе уже точное название.</p>
    </section>
    <Illustration src={art + "select-shift.webp"} motionSrc={art + "select-shift.gif"} alt="В программе два сеанса; один выделяется отметкой английских субтитров." caption="Сначала уточнение нужно для выбора: the film that has English subtitles." />
    <Rule lesson={lesson} />
    <StockBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "comma-shift.webp"} motionSrc={art + "comma-shift.gif"} alt="Название остаётся на месте, а между запятыми появляется справка о субтитрах." caption="Теперь фильм уже назван: справка с which не меняет сам выбор." />
    <SelfCheck prompt="У вас на билете уже написано Lantern Street. Как добавить справку о субтитрах?"
      options={["Lantern Street, which has English subtitles, starts at seven.", "Lantern Street, that has English subtitles, starts at seven.", "Lantern Street, has English subtitles, starts at seven."]}
      answer="Lantern Street, which has English subtitles, starts at seven." why="Название уже определяет фильм. Для дополнительной справки нужны which и запятые." />
    <DialoguePractice scenarioId="film-night" />
    <section className="card">
      <h2>Шесть выражений для киновечера</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><FilmDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
