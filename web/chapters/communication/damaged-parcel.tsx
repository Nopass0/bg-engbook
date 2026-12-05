"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Compare, Cover, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./damaged-parcel.module.css";

export const chapter = { title: "Посылка пришла повреждённой", icon: "PackageOpen", tag: "B1", lesson: "damaged-parcel", order: 3 };
const art = "/art/damaged-parcel/";

function Sequence({ name, alt, caption }: {
  name: "arrival" | "options"; alt: string; caption: string;
}) {
  return <figure className={styles.scene}>
    <picture>
      <source srcSet={art + name + ".gif"} media="(prefers-reduced-motion: no-preference)" type="image/gif" />
      <img src={art + name + ".webp"} alt={alt} width={720} height={320} loading="lazy" />
    </picture>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function ObserveOrGuess() {
  const [focus, setFocus] = useState<"condition" | "action">("condition");
  const forms = {
    condition: ["The box arrived damaged.", "Состояние в момент доставки, без предположения о том, где коробку повредили."],
    action: ["The box was crushed in transit.", "Пассив описывает действие над коробкой и уточняет этап. Используйте, если известно, что коробку помяли именно в пути."],
  };
  return <section className="card">
    <h2>Одно фото, два описания</h2>
    <p>Нажмите на цель сообщения. Сравните, что в каждой реплике утверждается, а что остаётся неизвестным.</p>
    <div className={styles.switches} role="group" aria-label="Фокус сообщения">
      <button type="button" aria-pressed={focus==="condition"} onClick={()=>setFocus("condition")}>Состояние при доставке</button>
      <button type="button" aria-pressed={focus==="action"} onClick={()=>setFocus("action")}>Действие над коробкой</button>
    </div>
    <div aria-live="polite"><Speak text={forms[focus][0]} /><p>{forms[focus][1]}</p></div>
  </section>;
}

/** An optional private comparison exercise: neither draft nor result is sent. */
function CompareOwnMessage({ lesson }: { lesson: LessonData }) {
  const exercise = lesson.notes?.free;
  const draftId = useId();
  if (!exercise || !("example" in exercise)) return null;
  return <section className="card">
    <h2>Составьте сообщение в поддержку</h2>
    <RichText text={exercise.prompt} />
    <label htmlFor={draftId}>Ваш черновик</label>
    <textarea id={draftId} className={styles.draft} lang="en" rows={4} maxLength={600} />
    <details>
      <summary>Сравнить со своим ответом</summary>
      <p><RichText text={exercise.criteria} /></p>
      <Speak text={exercise.example} />
    </details>
    <p>Самопроверка: текст не отправляется, баллы не начисляются.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{(lesson)=><>
    <Cover lesson={lesson} image={art+"cover.webp"} alt="Открытая почтовая коробка, треснувшая кружка и переписка с магазином на столе." />
    <section className="card">
      <h2>Сцена: подарок приехал с трещиной</h2>
      <p>До праздника два дня. Магазин ещё не знает о проблеме. Ваша цель: помочь найти заказ, назвать то, что видно, выбрать замену или возврат денег и точно понять, что делать с посылкой.</p>
    </section>
    <Sequence name="arrival" alt="Коробка сначала закрыта, потом открыта; на кружке обнаруживается трещина." caption="Сначала доставка, потом осмотр. Замеченная позже трещина сама по себе не доказывает, кто повредил товар." />
    <Rule lesson={lesson} />
    <ObserveOrGuess />
    <GrammarNotes lesson={lesson} />
    <section className="card">
      <h2>Разберите конструкцию</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map(p =>
        "image" in p && p.image ? <details key={p.label} className={styles.tile}>
          <summary>{p.label}</summary>
          <img src={p.image.src} alt={p.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={p.example} />
        </details> : null
      )}</div>
    </section>
    <Compare title="Какой ответ вам нужен от магазина?" items={[
      {label:"Взамен",example:"I’d like a replacement, please.",hint:"Вы всё ещё хотите тот же товар, только целый."},
      {label:"Деньги обратно",example:"Could I get a refund instead?",hint:"Вы не хотите ждать новую кружку."},
      {label:"Порядок отправки",example:"Could you email me a return label?",hint:"Предыдущий шаг согласован; теперь важно узнать, как вернуть отправление."},
    ]} />
    <Sequence name="options" alt="От повреждённой кружки расходятся два пути: целая кружка или деньги на карте." caption="Замена и возврат денег — разные решения. Этикетка нужна только по инструкции магазина." />
    <SelfCheck prompt="Магазин готов заменить кружку, но вы не успеваете дождаться новой. Как ясно сменить решение?" options={["Could I get a refund instead?","Can you refund a replacement label?","The parcel was arrived."]} answer="Could I get a refund instead?" why="Refund означает вернуть деньги, а instead показывает, что вы выбираете это вместо предложенной замены." />
    <DialoguePractice scenarioId="parcel-support" />
    <section className="card">
      <h2>Шесть выражений для магазина</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word=>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <CompareOwnMessage lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
