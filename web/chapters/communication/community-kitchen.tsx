"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./community-kitchen.module.css";

export const chapter = { title: "Волонтёрская кухня: «даже если» или «хотя»?", icon: "BookOpen", tag: "B1", lesson: "community-kitchen", order: 15 };
const art = "/art/community-kitchen/";
const choices = [
  { label: "Факт: even though", voice: "Even though we ran short of bowls, we kept serving.", image: "fact", alt: "У кухни уже не хватает мисок, но стойка открыта.", note: "Нехватка подтверждена. Можно поставить факт в прошлое, если рассказываете о прошедшем ужине." },
  { label: "План тот же: even if", voice: "Even if we run short of bowls, we’ll keep serving.", image: "stable", alt: "От двух возможных состояний ведут стрелки к открытой стойке.", note: "Если мисок достаточно, подача идёт. Если нет, она тоже идёт." },
  { label: "Требование: only if", voice: "We’ll serve dessert only if we have enough plates.", image: "gate", alt: "Без тарелок десерт остаётся на кухне.", note: "Тарелки нужны обязательно. Их достаточно? Теперь подавать десерт возможно, но обещания ещё нет." },
  { label: "Запасной ход: if", voice: "If we run short of bowls, we’ll dish up in cups.", image: "contingency", alt: "Только от ветки нехватки идёт стрелка к стаканчикам.", note: "Это не общий план, а конкретный ответ на случай, если мисок не хватит." },
] as const;

function PlanBoard() {
  const [selected, setSelected] = useState(0);
  const current = choices[selected];
  return <section className="card">
    <h2>Проверьте, что меняется в плане</h2>
    <div role="group" aria-label="Что известно о раздаче" className={styles.controls}>
      {choices.map((choice, i) => <button type="button" key={choice.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{choice.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={art + current.image + ".webp"} alt={current.alt} width={720} height={320} />
      <div><Speak text={current.voice} /><p>{current.note}</p></div>
    </div>
  </section>;
}

function KitchenDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите короткую сводку волонтёрам</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Тёплая кухня, раздача ужина и запасной поднос." />
    <section className="card">
      <h2>Сцена: ужин в районном центре</h2>
      <p>Очередь собралась, а запасной поднос опаздывает. Подготовьте две честные реплики: что уже случилось и как вы будете действовать, если мисок не хватит.</p>
    </section>
    <Illustration src={art + "fork.webp"} motionSrc={art + "fork.gif"} alt="Две возможные ветки, достаточно или мало мисок, приводят к одной стойке." caption="Even if: меняем предполагаемое обстоятельство, но не решение продолжать подачу." />
    <Rule lesson={lesson} />
    <PlanBoard />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "service.webp"} motionSrc={art + "service.gif"} alt="Пока поднос в пути, на стойку ставят три порции." caption="Even though: поднос уже опаздывает, и это не останавливает подачу." />
    <SelfCheck prompt="Ещё рано судить, хватит ли мисок. Но ужин точно не отменят. Что сказать?"
      options={["Even though we ran short, we cancelled dinner.", "Even if we run short, we won’t cancel dinner.", "We’ll keep serving only if we run short."]}
      answer="Even if we run short, we won’t cancel dinner." why="Нехватка только возможна. Even if сообщает, что она не изменит решение." />
    <DialoguePractice scenarioId="community-kitchen" />
    <section className="card">
      <h2>Шесть выражений волонтёрской кухни</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <KitchenDraft lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
