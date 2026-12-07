"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./lan-gear.module.css";

export const chapter = {
  title: "На игровом турнире: whose, my и mine",
  icon: "BookOpen", tag: "A2", lesson: "lan-gear", order: 29,
};
const art = "/art/lan-gear/";
const cues = [
  "The blue headset has an M on it.",
  "Look at the headset with the blue sticker.",
  "I can see your sticker now.",
  "The two cables have a team tag.",
] as const;

function OwnershipBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const item = patterns[selected];
  if (!item || !cues[selected] || !("image" in item) || !item.image || typeof item.image !== "object"
    || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Сначала вещь, затем владелец</h2>
    <p>Переключите карточку и прослушайте вопрос или ответ. Проверьте, назван ли предмет после притяжательного слова.</p>
    <div className={styles.controls} role="group" aria-label="Владелец на турнире">
      {patterns.map((pattern, i) => <button type="button" key={pattern.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{pattern.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <Illustration src={item.image.src} alt={item.image.alt} caption={item.label} />
      <div><p><Speak text={cues[selected]} /></p><p><Speak text={item.example} /></p>
        <p><RichText text={item.explanation} /></p></div>
    </div>
  </section>;
}

function DescribeYourGear({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Опишите свою гарнитуру</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик на английском</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Сверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется и не приносит XP.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Три игровых станции с геймпадами и оранжевое табло первого матча." />
    <section className="card">
      <h2>Сцена: две похожие гарнитуры</h2>
      <p>В клубе начинается командный турнир. Мия и Нора положили похожие гарнитуры на общий стол. У Мии синяя наклейка M, у Норы оранжевая N. Два кабеля с зелёной биркой принадлежат команде. Заберите только то, что ваше.</p>
      <Illustration src={art + "booth.webp"} alt="Две похожие гарнитуры лежат рядом: одна отмечена синей буквой M, другая оранжевой N." caption="Цвет и буква помогают отличить вещи даже на общем столе." />
      <dl className={styles.quick}>
        <div><dt>Вопрос о владельце</dt><dd><Speak text="Whose headset is this?" /></dd></div>
        <div><dt>Ответ с отличительной меткой</dt><dd><Speak text="Mine has a blue sticker." /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "swap-motion.webp"} motionSrc={art + "swap-motion.gif"} alt="Подсветка переходит с блоков MY HEADSET к одной карточке MINE." caption="Когда вещь уже названа, mine может заменить всё сочетание my headset." />
    <Rule lesson={lesson} /><OwnershipBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "label-motion.webp"} motionSrc={art + "label-motion.gif"} alt="Подсветка движется между гарнитурами и показывает метки M и N." caption="Не угадывайте по цвету гарнитуры. Проверьте её наклейку." />
    <SelfCheck prompt="Кабели принадлежат команде. Как сказать «они наши»?" options={["They’re our.", "They’re ours.", "It’s ours."]} answer="They’re ours." why="Предметы во множественном числе → they. Ours заменяет our cables целиком." />
    <DialoguePractice scenarioId="lan-gear" />
    <section className="card">
      <h2>Шесть выражений для игровой стойки</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><DescribeYourGear lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
