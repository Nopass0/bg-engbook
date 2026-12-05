"use client";

import { DialoguePractice } from "../../components/dialogue/practice";
import { FreePractice } from "../../components/free-practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Compare, Cover, Lesson, Quiz, Rule, SelfCheck } from "../../components/lesson";
import { Speak } from "../../components/rich-text";
import styles from "./hotel-late-arrival.module.css";

export const chapter = {
  title: "Позднее заселение в отель",
  icon: "Hotel",
  tag: "A2–B1",
  lesson: "hotel-late-arrival",
  order: 2,
};
const art = "/art/hotel-late-arrival/";

function Sequence({ scene, alt, caption }: {
  scene: "station-clock" | "arrival-route"; alt: string; caption: string;
}) {
  return <figure className={styles.sequence}>
    <picture>
      <source srcSet={art + scene + ".gif"} media="(prefers-reduced-motion: no-preference)" type="image/gif" />
      <img src={art + scene + ".webp"} width={720} height={320} alt={alt} loading="lazy" />
    </picture>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{(lesson) => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Пассажир с чемоданом у ночного поезда звонит в отель." align="center" />
    <section className="card">
      <h2>Сцена: поезд задерживается</h2>
      <p>У вас уже есть номер на эту ночь, но к стойке вы попадёте после полуночи. Научитесь договариваться о заселении по телефону: назвать бронь, сообщить примерное время, выяснить условия и повторить инструкцию. Это дополнительная практика: основной маршрут не меняется.</p>
    </section>
    <Sequence scene="station-clock" alt="Поезд приходит в 23:50 вместо 22:10, а у отеля вы будете около 00:20." caption="Назовите время прибытия в отель, а не время на табло вокзала." />
    <Rule lesson={lesson} />
    <Compare title="Прогноз, просьба или условие?" items={[
      { label: "Сообщить время", example: "I won’t arrive before midnight.", hint: "Говорящий сообщает прогноз, но ещё ничего не просит." },
      { label: "Попросить сохранить номер", example: "Could you hold the room until twelve thirty?", hint: "Здесь есть конкретная просьба и предел ожидания." },
      { label: "Выяснить, что возможно", example: "If I arrive after midnight, can I still check in?", hint: "Сначала условие, затем вопрос о правилах отеля." },
    ]} />
    <GrammarNotes lesson={lesson} />
    <section className="card">
      <h2>Разберите фразу по частям</h2>
      <div className={styles.grid}>{lesson.notes?.patterns?.map((pattern) =>
        "image" in pattern && pattern.image ? <details key={pattern.label} className={styles.tile}>
          <summary>{pattern.label}</summary>
          <img src={pattern.image.src} alt={pattern.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={pattern.example} />
        </details> : null
      )}</div>
    </section>
    <Sequence scene="arrival-route" alt="После закрытия главного входа гость следует к боковому входу по инструкции администратора." caption="Предложенный маршрут нужно подтвердить: повторите, какой вход и с какого времени." />
    <SelfCheck
      prompt="Администратор: «Главный вход после одиннадцати закрыт». Как убедиться, что вы верно поняли инструкцию?"
      options={["Thanks, I guess it’s fine.", "Let me check: I use the side entrance, right?", "Could you check out now?"]}
      answer="Let me check: I use the side entrance, right?"
      why="Назовите вход прямо. Это позволяет администратору подтвердить или исправить инструкцию."
    />
    <DialoguePractice scenarioId="hotel-after-midnight" />
    <section className="card">
      <h2>Шесть выражений для звонка</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map((word) =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} />
          <p>{word.translation}</p>
          <details><summary>Услышать в предложении</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
    <FreePractice id={id} lesson={lesson} />
  </>}</Lesson>;
}
