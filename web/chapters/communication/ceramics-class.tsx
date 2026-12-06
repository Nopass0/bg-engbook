"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./ceramics-class.module.css";

export const chapter = { title: "В гончарной студии: делать было не нужно", icon: "BookOpen", tag: "B2", lesson: "ceramics-class", order: 20 };
const art = "/art/ceramics-class/";

function NecessityBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Когда и что было нужно?</h2>
    <div className={styles.controls} role="group" aria-label="Необходимость и факт действия">
      {patterns.map((p, i) => <button type="button" key={p.label} aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{p.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={current.image.src} alt={current.image.alt} width={720} height={320} />
      <div><Speak text={current.example} /><p><RichText text={current.explanation} /></p></div>
    </div>
  </section>;
}

function CeramicsDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите две реплики Сэма</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Гончарный круг, горшки на стеллаже и фартук на крючке." />
    <section className="card"><h2>Сцена: фартук уже в сумке</h2>
      <p>Вы пришли на первое занятие с собственным фартуком и резцом. У каждого новичка уже есть комплект от студии. Как сказать, что вы зря принесли свой? А как уточнить, что надо будет взять в следующий раз?</p>
      <Illustration src={art + "bench.webp"} alt="На столе лежат свой фартук и выданный, рядом с двумя карточками." caption="Требование и факт — разные вопросы. Свой фартук уже принесли, хотя в нём не было необходимости." />
    </section>
    <Illustration src={art + "arrival.webp"} motionSrc={art + "arrival.gif"} alt="Индикатор движется от сумки у двери к столу с выданным фартуком." caption="Needn’t have brought: сначала принесли, потом выяснили, что это было лишним." />
    <Rule lesson={lesson} />
    <NecessityBoard lesson={lesson} />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "paths.webp"} motionSrc={art + "paths.gif"} alt="Две стрелки ведут от необязательного фартука к крючку дома и к сумке." caption="Didn’t need to сообщает только об отсутствии требования. Остальное уточняет продолжение фразы." />
    <SelfCheck prompt="Сэм говорит: I didn’t need to bring an apron. Он точно оставил его дома?"
      options={["Да, эта форма всегда означает, что фартук остался дома.", "Нет. Из фразы известно только, что фартук не был обязателен.", "Фраза означает запрет приносить фартук."]}
      answer="Нет. Из фразы известно только, что фартук не был обязателен." why="Факт можно уточнить: so I left it at home или but I brought one anyway." />
    <DialoguePractice scenarioId="ceramics-class" />
    <section className="card">
      <h2>Шесть слов гончарной студии</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><CeramicsDraft lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
