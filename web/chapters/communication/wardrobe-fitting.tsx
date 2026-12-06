"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./wardrobe-fitting.module.css";

export const chapter = { title: "В театральном ателье: have something done", icon: "BookOpen", tag: "B1–B2", lesson: "wardrobe-fitting", order: 23 };
const art = "/art/wardrobe-fitting/";

function RuleBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const current = patterns[selected];
  if (!current || !("image" in current) || !current.image || typeof current.image !== "object"
    || !("src" in current.image) || typeof current.image.src !== "string"
    || !("alt" in current.image) || typeof current.image.alt !== "string") return null;
  return <section className="card">
    <h2>Кто делает работу?</h2>
    <div className={styles.controls} role="group" aria-label="Кто выполняет работу">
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
    <h2>Сформулируйте заказ на переделку</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Костюмерная перед спектаклем: манекены, куртка, ткань и часы." />
    <section className="card"><h2>Сцена: примерка перед спектаклем</h2>
      <p>К шести нужна куртка по фигуре. Талия велика, молния заедает. Ателье берётся ушить куртку сегодня, но молнию может заменить лишь завтра. Согласуйте одну работу или договоритесь о примерке запасного костюма.</p>
      <Illustration src={art + "table.webp"} alt="На столе лист заказа, булавки и куртка." caption="Сначала назовите нужную переделку; срок и запасной вариант уточняются отдельно." />
    </section>
    <Illustration src={art + "handover.webp"} motionSrc={art + "handover.gif"} alt="От актёра куртка переходит к портному." caption="I had the jacket taken in: актёр организовал работу, портной её выполнил." />
    <Rule lesson={lesson} /><RuleBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "stitch.webp"} motionSrc={art + "stitch.gif"} alt="Линия стежков постепенно появляется на подгибке." caption="We’re having the sleeves shortened: переделка в процессе; готовый костюм пока не выдали." />
    <SelfCheck prompt="Чем отличаются I fixed the case и I had the case fixed?"
      options={["В первой фразе я чиню, во второй организую ремонт.", "Обе фразы означают только мою работу.", "Во второй фразе чехол действует сам."]}
      answer="В первой фразе я чиню, во второй организую ремонт."
      why="В первой фразе I — исполнитель. Во второй чехол получает действие, организатор называет результат." />
    <DialoguePractice scenarioId="wardrobe-fitting" />
    <section className="card">
      <h2>Шесть выражений для примерки</h2>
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
