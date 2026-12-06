"use client";

import { useId, useState } from "react";
import { Ellipsis } from "lucide-react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Compare, Cover, Lesson, Quiz, Rule, SelfCheck } from "../../components/lesson";
import { Speak } from "../../components/rich-text";
import styles from "./night-bus.module.css";

export const chapter = { title: "Последний автобус: уточнить маршрут", icon: "Route", tag: "A2", lesson: "night-bus", order: 3 };
const art = "/art/night-bus/";

function RouteFigure({ name, alt, caption, animation = false }: {
  name: string; alt: string; caption?: string; animation?: boolean;
}) {
  const image = <img src={art + name + ".webp"} alt={alt} width={720} height={320} loading="lazy" />;
  return <figure className={styles.figure} data-engbook-figure>
    {animation ? <picture>
      <source srcSet={art + name + ".gif"} type="image/gif" media="(prefers-reduced-motion: no-preference)" />
      {image}
    </picture> : image}
    <figcaption className="figure-caption-actions">
      <span>{caption ?? alt}</span>
      <button type="button" aria-label="Действия с иллюстрацией" aria-haspopup="menu"
        className="figure-menu-button" data-engbook-context-trigger><Ellipsis size={18} aria-hidden="true" /></button>
    </figcaption>
  </figure>;
}

const routeOptions = [
  { id: "departure", label: "Во сколько отправляется?", english: "What time does the N8 leave?", answer: "At eleven twenty, from Stop B.", detail: "Нужно прочитать время на часах, а не число минут." },
  { id: "duration", label: "Сколько ехать?", english: "How long does it take to get there?", answer: "It takes fifteen minutes.", detail: "Здесь ответ сообщает длительность самой поездки. Ожидание не входит." },
  { id: "exit", label: "Где выходить?", english: "Where do I get off?", answer: "Get off at Market Square.", detail: "Ответ называет остановку для выхода, а не место, откуда автобус отправляется." },
] as const;

function RouteBoard() {
  const [selection, setSelection] = useState(0);
  const item = routeOptions[selection];
  const room = useId();
  return <section className="card">
    <h2>Три разных вопроса к одному маршруту</h2>
    <ul className={styles.rows} aria-label="Вымышленное расписание">
      <li><strong>Автобус</strong><strong>Отправление</strong><strong>Куда идёт</strong></li>
      <li><span>24</span><span>Отменён</span><span>Market Square</span></li>
      <li><span>31</span><span>23:10 · A</span><span>Library</span></li>
      <li><span>N8</span><span>23:20 · B</span><span>Market Square</span></li>
    </ul>
    <div className={styles.switches} role="group" aria-label="Что нужно узнать">
      {routeOptions.map((option, i) => <button key={option.id} type="button"
        aria-controls={room} aria-pressed={selection === i}
        className={selection === i ? "button" : "button ghost"} onClick={() => setSelection(i)}>
        {option.label}
      </button>)}
    </div>
    <div className={styles.answer} id={room} aria-live="polite">
      <p><Speak key={item.english} text={item.english} /></p>
      <p><Speak key={item.answer} text={item.answer} /></p>
      <p>{item.detail}</p>
    </div>
  </section>;
}

function TransferDraft({ exercise }: { exercise: { prompt: string; example: string; criteria: string[] } }) {
  const field = useId();
  return <section className="card">
    <h2>Проверьте свой маршрут вслух</h2>
    <p>{exercise.prompt}</p>
    <label htmlFor={field}>Три английские реплики</label>
    <textarea className={styles.draft} id={field} rows={4} lang="en" maxLength={500} />
    <p>Черновик остаётся на странице и не отправляется.</p>
    <details><summary>Образец для самопроверки</summary>
      <Speak text={exercise.example} />
      <ul>{exercise.criteria.map(item => <li key={item}>{item}</li>)}</ul>
    </details>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Ночная автобусная станция, на табло отменённый 24 и ночной N8." align="center" />
    <section className="card"><h2>23:05. Автобус 24 отменили</h2>
      <p>Вы у станции Depot, гостиница около Market Square. Прямой N8 поедет от площадки B, а с площадки A уходит автобус до Library. Цель: узнать правильный маршрут, время отправления и где выйти. Номера, карта и расписание вымышлены; глава дополнительная и не меняет порядок курса.</p>
    </section>
    <RouteFigure name="direct" animation alt="Точка по синей линии едет от Depot до Market Square без пересадки." caption="Синяя линия показывает поездку напрямую; два кружка не означают два автобуса." />
    <Rule lesson={lesson} />
    <RouteBoard />
    <Compare title="Что именно отвечает на вопрос?"
      items={[
        {label:"Время на часах",example:"It leaves at eleven twenty.",hint:"23:20, а не двадцать минут ожидания."},
        {label:"Длительность",example:"It takes fifteen minutes.",hint:"15 минут после отправления."},
        {label:"Место выхода",example:"Get off at Market Square.",hint:"Stop B уже позади: там вы сели."},
      ]} />
    <GrammarNotes lesson={lesson} />
    <section className="card"><h2>Три конструкции на схеме</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map(p =>
        "image" in p && p.image ? <details className={styles.tile} key={p.label}><summary>{p.label}</summary>
          <RouteFigure name={p.image.src.split("/").at(-1)!.replace(".webp","")} alt={p.image.alt} />
          <Speak text={p.example} />
        </details> : null)}</div>
    </section>
    <RouteFigure name="transfer" animation alt="На Library первая линия заканчивается; появляется второй автобус до площади." caption="Сойдите у Library и сядьте на N5: один кружок на схеме означает пересадку." />
    <SelfCheck prompt="Вы уже знаете, что автобус отправляется в 23:20. Как спросить, сколько длится сама поездка?"
      options={["What time does it leave?", "How long does it take to get there?", "Where do I get off?"]}
      answer="How long does it take to get there?" why="How long спрашивает длительность. Ответ может быть: It takes fifteen minutes." />
    <DialoguePractice scenarioId="night-bus" />
    <section className="card"><h2>Шесть выражений для ночной поездки</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article className={styles.tile} key={word.term}>
          <RouteFigure name={word.image.src.split("/").at(-1)!.replace(".webp","")} alt={word.image.alt} />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать пример</summary><Speak text={word.example} /></details>
        </article> : null)}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    {lesson.notes && "freePractice" in lesson.notes && lesson.notes.freePractice ? <TransferDraft exercise={lesson.notes.freePractice} /> : null}
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
