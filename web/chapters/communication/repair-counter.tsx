"use client";

import { useState } from "react";
import { Ellipsis } from "lucide-react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Compare, Cover, Lesson, Quiz, Rule, SelfCheck } from "../../components/lesson";
import { Speak } from "../../components/rich-text";
import styles from "./repair-counter.module.css";

export const chapter = {
  title: "Ноутбук не включается: разговор в мастерской",
  icon: "Laptop",
  tag: "A2–B1",
  lesson: "repair-counter",
  order: 4,
};

const art = "/art/repair-counter/";

function ImageActions() {
  return <button type="button" aria-label="Действия с иллюстрацией" aria-haspopup="menu"
    className="figure-menu-button" data-engbook-context-trigger>
    <Ellipsis size={18} aria-hidden="true" />
  </button>;
}

function StudyImage({ src, alt }: { src: string; alt: string }) {
  return <figure className={styles.studyImage} data-engbook-figure>
    <img src={src} alt={alt} width={720} height={320} loading="lazy" />
    <figcaption className="figure-caption-actions"><span>{alt}</span><ImageActions /></figcaption>
  </figure>;
}

function Sequence({ name, alt, caption }: {
  name: "power-test" | "estimate-first";
  alt: string;
  caption: string;
}) {
  return <figure className={styles.sequence} data-engbook-figure>
    <picture>
      <source srcSet={art + name + ".gif"} media="(prefers-reduced-motion: no-preference)" type="image/gif" />
      <img src={art + name + ".webp"} width={720} height={320} alt={alt} loading="lazy" />
    </picture>
    <figcaption className="figure-caption-actions"><span>{caption}</span><ImageActions /></figcaption>
  </figure>;
}

function CounterDraft() {
  const [draft, setDraft] = useState("");
  return <section className="card">
    <h2>Запишите реплику для другой ситуации</h2>
    <p>Ноутбук включается, но громко шумит. Вчера вы закрыли все программы, и это не помогло. Попросите назвать примерную цену до ремонта.</p>
    <label htmlFor="repair-draft">Ваши три реплики для мастерской</label>
    <textarea id="repair-draft" className={styles.draft} lang="en" maxLength={500}
      value={draft} onChange={(event) => setDraft(event.target.value)} />
    <p>Черновик не отправляется и не оценивается. Сравните смысл с образцом.</p>
    <details><summary>Образец и критерии</summary>
      <Speak text="My laptop turns on, but the fan is very loud. I closed all my apps yesterday, but it didn’t help. Could you give me an estimate before you start the repair?" />
      <ul><li>Есть текущий симптом, но нет неподтверждённого диагноза.</li><li>Попытка в прошлом отделена от её результата.</li><li>Из просьбы ясно, что цена нужна до ремонта.</li></ul>
    </details>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{(lesson) => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Посетитель кладёт ноутбук на деревянную стойку мастерской." align="center" />
    <section className="card">
      <h2>Сцена: ноутбук нужен к четвергу</h2>
      <p>Покажите мастеру, что именно происходит, объясните вчерашнюю попытку проверить зарядку и договоритесь о следующем шаге. Это дополнительный бесплатный урок: прохождение не меняет порядок основного маршрута.</p>
    </section>
    <Sequence name="power-test" alt="Рука нажимает кнопку, индикатор зарядки загорается, но экран остаётся чёрным." caption="Сообщите оба наблюдения: индикатор горит, экран чёрный. Одно из них не отменяет другое." />
    <Rule lesson={lesson} />
    <Compare title="Три разных части сообщения" items={[
      { label: "Симптом сейчас", example: "It doesn’t turn on.", hint: "Это можно наблюдать при повторном нажатии." },
      { label: "Попытка вчера", example: "I tried another charger, but nothing changed.", hint: "Это действие и его результат, а не состояние сейчас." },
      { label: "Условие согласия", example: "Please call me before you start the repair.", hint: "Вы не разрешаете ремонт без предварительного звонка." },
    ]} />
    <GrammarNotes lesson={lesson} />
    <section className="card">
      <h2>Три конструкции крупным планом</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map((p) => "image" in p && p.image ? <details key={p.label} className={styles.tile}>
        <summary>{p.label}</summary>
        <StudyImage src={p.image.src} alt={p.image.alt} />
        <Speak text={p.example} />
      </details> : null)}</div>
    </section>
    <Sequence name="estimate-first" alt="По линии времени сначала появляется телефон со сметой, затем инструмент ремонта." caption="Смета и звонок должны прозвучать раньше ремонта. Точка согласования меняет порядок работ." />
    <SelfCheck prompt="Мастер говорит: «Я начну ремонт завтра». Вам сначала нужна смета. Что выбрать?"
      options={["Please call me after you start.", "Please call me with an estimate before you start.", "Just fix it."]}
      answer="Please call me with an estimate before you start."
      why="Before you start ставит звонок перед началом, а estimate объясняет, что нужно обсудить." />
    <DialoguePractice scenarioId="laptop-repair-intake" />
    <section className="card">
      <h2>Шесть выражений для мастерской</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map((word) =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <StudyImage src={word.image.src} alt={word.image.alt} />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <CounterDraft />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
