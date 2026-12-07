"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./record-fair.module.css";

export const chapter = {
  title: "На ярмарке пластинок: So do I и Neither can I",
  icon: "BookOpen", tag: "B1", lesson: "record-fair", order: 27,
};
const art = "/art/record-fair/";
const cues = [
  "I listen to jazz at home.",
  "I’m looking for a used pressing.",
  "I can’t stay after six.",
  "I heard that album yesterday.",
] as const;

function AgreementBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const item = patterns[selected];
  if (!item || !cues[selected] || !("image" in item) || !item.image || typeof item.image !== "object"
    || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Подберите ответ к первой реплике</h2>
    <p>Переключите ситуацию. Прослушайте сначала реплику друга, потом короткое согласие.</p>
    <div className={styles.controls} role="group" aria-label="Вариант согласия">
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

function ListeningPlan({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Ответьте другу и предложите план</h2>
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
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Двое покупателей у стойки с тремя пластинками; справа стол с проигрывателем для прослушивания." />
    <section className="card">
      <h2>Сцена: пять минут у стойки с винилом</h2>
      <p>Вы и Сэм любите джаз, но не можете ждать после шести. Ответ «я тоже» звучит по-разному, когда вы соглашаетесь с привычкой и с ограничением.</p>
      <Illustration src={art + "stall.webp"} alt="Между ящиком с пластинками и выходом виден стол для прослушивания." caption="Решите, услышите ли один трек вместе, сравните два разных или вернётесь позже." />
      <dl className={styles.quick}>
        <div><dt>Оба слушаем джаз</dt><dd><Speak text="I listen to jazz at home." /> <Speak text="So do I." /></dd></div>
        <div><dt>Оба не можем задержаться</dt><dd><Speak text="I can’t stay after six." /> <Speak text="Neither can I." /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "aux-route.webp"} motionSrc={art + "aux-route.gif"}
      alt="Маркер проходит от исходного действия к подсказке do, am, did или can."
      caption="Проверьте знак и глагол отдельно: у heard нет вспомогательного слова, поэтому So did I." />
    <Rule lesson={lesson} /><AgreementBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "time-limit.webp"} motionSrc={art + "time-limit.gif"}
      alt="Две отметки времени движутся к одному пределу, шести часам."
      caption="Neither can I подтверждает общее ограничение. После него можно предложить одну минуту прослушивания." />
    <SelfCheck prompt="Сэм говорит I’m looking for a used pressing. Вы тоже ищете такую пластинку. Как ответите?"
      options={["So am I.", "So do I.", "Neither am I."]} answer="So am I."
      why="В исходной фразе уже есть am, и она утвердительная. Дополнительный do не нужен." />
    <DialoguePractice scenarioId="record-fair" />
    <section className="card">
      <h2>Шесть выражений для выбора пластинки</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><ListeningPlan lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
