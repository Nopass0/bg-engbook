"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./lantern-trail.module.css";

export const chapter = { title: "Настольная игра: можно, нужно или нельзя?", icon: "BookOpen", tag: "B1", lesson: "lantern-trail", order: 22 };
const art = "/art/lantern-trail/";

function RuleBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Какое это правило?</h2>
    <div className={styles.controls} role="group" aria-label="Тип правила">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function RuleDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Объясните правила другой игры</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Настольная карта вечернего леса: река, фонари, мост и тропы к лагерю." />
    <section className="card"><h2>Сцена: первый ход в Lantern Trail</h2>
      <p>Цель команды — добраться до лагеря до конца раунда. Одну карту в начале хода берёт каждый. Фишку можно вести лесом или по мосту; прыгать через реку нельзя. На клетке подсказки можно потратить фонарь или оставить его на потом.</p>
      <Illustration src={art + "table.webp"} alt="Открытая карта, три фишки и колода на столе." caption="Прежде чем двигать фишку, отделите обязательные шаги от разрешённых маршрутов." />
    </section>
    <Illustration src={art + "crossing.webp"} motionSrc={art + "crossing.gif"} alt="Фишка не пересекает воду напрямую, а проходит по мосту." caption="Mustn’t означает, что путь через воду без моста закрыт." />
    <Rule lesson={lesson} />
    <RuleBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "choice.webp"} motionSrc={art + "choice.gif"} alt="От одной клетки идут две тропы: сохранить жетон или открыть подсказку." caption="Don’t have to не закрывает ни один из этих вариантов." />
    <SelfCheck prompt="В комнате с пазлами объясняют: «Можно разгадать загадку с подсказкой или без». Что скажет ведущий?"
      options={["You don’t have to ask for a clue.", "You mustn’t ask for a clue.", "You have to ask for a clue."]} answer="You don’t have to ask for a clue."
      why="Необязательная подсказка остаётся разрешённой. Mustn’t запрещает её, have to делает обязательной." />
    <DialoguePractice scenarioId="lantern-trail" />
    <section className="card">
      <h2>Шесть выражений для игрового стола</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><RuleDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
