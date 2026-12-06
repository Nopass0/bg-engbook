"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./studio-lost-property.module.css";

export const chapter = { title: "В керамической студии: как вежливо уточнить, где искать", icon: "BookOpen", tag: "B1", lesson: "studio-lost-property", order: 14 };
const art = "/art/studio-lost-property/";
const choices = [
  { label: "Что / где?", voice: "Could you tell me where the sketchbook is?", image: "where-order", alt: "После WHERE карточка SKETCHBOOK встаёт перед IS.", note: "Уже известно, что тетрадь нашли. Нужна её локация. Сравните: Where is the sketchbook?" },
  { label: "Во сколько?", voice: "Could you tell me when the studio closes?", image: "does-order", alt: "Вложенный вопрос без DOES; CLOSE получает окончание S.", note: "Does больше не нужен: время выражено формой closes." },
  { label: "Да или нет?", voice: "Do you know whether anyone handed it in?", image: "whether-fork", alt: "От карточки WHETHER две стрелки к ответам YES и NO.", note: "Спросите, нашлась ли тетрадь, только потом — где она лежит." },
  { label: "Не спрашиваю", voice: "I wonder where the sketchbook is.", image: "question-mark", alt: "Одна внутренняя часть, но разные знаки во внешней фразе.", note: "Вся реплика начинается как утверждение. В нейтральном письме в конце ставим точку." },
] as const;

function QuestionBoard() {
  const [selected, setSelected] = useState(0);
  const current = choices[selected];
  return <section className="card">
    <h2>Соберите вопрос под задачу</h2>
    <div role="group" aria-label="Что вы хотите выяснить" className={styles.controls}>
      {choices.map((choice, i) => <button type="button" key={choice.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{choice.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={art + current.image + ".webp"} alt={current.alt} width={720} height={320} />
      <div><Speak text={current.voice} /><p>{current.note}</p></div>
    </div>
  </section>;
}

function LostItemDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Оставьте записку на стойке</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Керамическая студия: синие тетради на стойке рядом с чашкой и бирками." />
    <section className="card">
      <h2>Сцена: две похожие тетради</h2>
      <p>После занятия вы забыли тетрадь с эскизами. На стойке лежат две синие. Выясните, сдавали ли вашу, где её можно забрать и по какой примете сотрудник её узнает. Английские реплики можно прослушать.</p>
    </section>
    <Illustration src={art + "reorder.webp"} motionSrc={art + "reorder.gif"} alt="Карточка IS смещается с позиции перед SKETCHBOOK на позицию после неё." caption="У Where is…? есть инверсия. Но после Could you tell me слова идут в порядке the sketchbook is." />
    <Rule lesson={lesson} />
    <QuestionBoard />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "handoff.webp"} motionSrc={art + "handoff.gif"} alt="Тетрадь передают через стойку; сотрудница прикрепляет бирку M. K." caption="Сначала проверьте, сдавал ли её кто-нибудь, затем назовите примету: жёлтая резинка и инициалы M. K." />
    <SelfCheck prompt="Вы ещё не знаете, кто-нибудь нашёл тетрадь или нет. С чего начать?"
      options={["Could you tell me where did you find it?", "Do you know if anyone handed it in?", "Could you tell me where it is?"]}
      answer="Do you know if anyone handed it in?" why="Ответ «да» или «нет» нужен раньше вопроса «где». После if ставим anyone handed, а не did anyone hand." />
    <DialoguePractice scenarioId="studio-lost-property" />
    <section className="card">
      <h2>Шесть выражений для бюро находок</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <LostItemDraft lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
