"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./mural-planning.module.css";

export const chapter = { title: "Роспись двора: как предложить план", icon: "BookOpen", tag: "B1", lesson: "mural-planning", order: 19 };
const art = "/art/mural-planning/";

function ProposalBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Что вы хотите предложить?</h2>
    <div className={styles.controls} role="group" aria-label="Способы предложить действие">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function MuralDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите три реплики для команды</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Эскиз птицы, кирпичная стена и три образца краски в тёплых тонах." />
    <section className="card"><h2>Сцена: какой цвет выдержит кирпич?</h2>
      <p>Во дворе хотят нарисовать птицу над волнами. Бумажный эскиз готов, но краска на кирпиче может выглядеть иначе. Предложите маленькую проверку и договоритесь, кто сделает следующий шаг.</p>
      <Illustration src={art + "mural.webp"} alt="На кирпичной стене нарисованы птица и три волны." caption="Замысел готов. Начать можно с одного участка, а не со всей стены." />
    </section>
    <Illustration src={art + "compare.webp"} motionSrc={art + "compare.gif"} alt="На стене поочерёдно выделяются синий и жёлтый пробные выкрасы." caption="Suggest testing: вы предлагаете сравнить варианты, не назначая исполнителя." />
    <Rule lesson={lesson} />
    <ProposalBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "start.webp"} motionSrc={art + "start.gif"} alt="В нижнем углу постепенно растёт полоска краски; рядом стоят два участника." caption="Let’s start: команда уже договорилась и начинает вместе." />
    <SelfCheck prompt="Нужно явно предложить Майю как ответственного за образцы. Что сказать?"
      options={["I suggest Maya to bring the paint samples.", "I suggest that Maya bring the paint samples.", "I suggest bringing the paint samples."]}
      answer="I suggest that Maya bring the paint samples." why="That-часть называет Майю. Bringing называет только действие, а suggest Maya to bring не подходит." />
    <DialoguePractice scenarioId="mural-planning" />
    <section className="card">
      <h2>Шесть выражений для росписи</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><MuralDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
